// POST /api/brands/match
// Suggest brands for an event based on tag + audience overlap.
// Body: { event_id: string }

import { NextRequest } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import type { Brand, BrandMatchQuery } from '@/types';

// Simple scoring — each field overlap adds to the score.
function scoreBrand(brand: Brand, eventTags: string[]): number {
  let score = 0;

  const brandInterests: string[] =
    (brand.target_audience?.interests ?? []).map((i: string) =>
      i.toLowerCase()
    );

  const tagSet = new Set(eventTags.map((t) => t.toLowerCase()));

  // Audience interest overlap with event tags
  for (const interest of brandInterests) {
    if (tagSet.has(interest)) score += 3;
  }

  // Industry keyword appears in event tags
  if (brand.industry && tagSet.has(brand.industry.toLowerCase())) score += 2;

  return score;
}

export async function POST(request: NextRequest) {
  const supabase = await createClient();

  // Auth check
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body: BrandMatchQuery = await request.json();

  if (!body.event_id) {
    return Response.json({ error: 'event_id is required' }, { status: 400 });
  }

  // Fetch the event (must belong to a user's org)
  const { data: event, error: eventError } = await supabase
    .from('events')
    .select('id, tags, org_id')
    .eq('id', body.event_id)
    .single();

  if (eventError || !event) {
    return Response.json({ error: 'Event not found' }, { status: 404 });
  }

  const typedEvent = event as { id: string; tags: string[] | null; org_id: string };

  // Verify the caller owns the org hosting this event
  const { data: org, error: orgError } = await supabase
    .from('organizations')
    .select('id')
    .eq('id', typedEvent.org_id)
    .eq('owner_id', user.id)
    .single();

  if (orgError || !org) {
    return Response.json(
      { error: 'Forbidden: you do not own the organization hosting this event' },
      { status: 403 }
    );
  }

  // Fetch all active brands not already partnered with this event
  const { data: brands, error: brandsError } = await supabase
    .from('brands')
    .select('*')
    .eq('is_active', true);

  if (brandsError) {
    return Response.json({ error: brandsError.message }, { status: 500 });
  }

  // Filter out brands already in a pending/active partnership
  const { data: existingPartnerships } = await supabase
    .from('brand_partnerships')
    .select('brand_id')
    .eq('event_id', body.event_id)
    .in('status', ['pending', 'active']);

  const alreadyPartnerIds = new Set(
    (existingPartnerships ?? []).map((p: { brand_id: string }) => p.brand_id)
  );

  const eventTags: string[] = typedEvent.tags ?? [];

  const scored = (brands ?? [])
    .filter((b: Brand) => !alreadyPartnerIds.has(b.id))
    .map((b: Brand) => ({ brand: b, score: scoreBrand(b, eventTags) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 10); // Return top 10 matches

  return Response.json({
    matches: scored.map(({ brand, score }) => ({ ...brand, match_score: score })),
  });
}
