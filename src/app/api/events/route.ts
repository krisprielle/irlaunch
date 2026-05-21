// GET  /api/events  — list published events (filters: date, location, tags)
// POST /api/events  — create a new event (host only)

import { NextRequest } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import type { CreateEventBody } from '@/types';

// -----------------------------------------------------------------------
// GET /api/events
// Query params:
//   location  — partial match on events.location (case-insensitive)
//   date      — ISO date string; returns events starting on or after this date
//   tags      — comma-separated list of tags; returns events containing ANY tag
// -----------------------------------------------------------------------
export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { searchParams } = request.nextUrl;

  const location = searchParams.get('location');
  const date     = searchParams.get('date');
  const tagsRaw  = searchParams.get('tags');
  const tags     = tagsRaw ? tagsRaw.split(',').map((t) => t.trim()) : [];

  let query = supabase
    .from('events')
    .select(`
      *,
      organization:organizations (id, name, slug, logo_url, industry)
    `)
    .eq('is_published', true)
    .order('starts_at', { ascending: true });

  if (location) {
    query = query.ilike('location', `%${location}%`);
  }

  if (date) {
    query = query.gte('starts_at', new Date(date).toISOString());
  }

  if (tags.length > 0) {
    // overlaps operator: returns rows where tags array contains any of the values
    query = query.overlaps('tags', tags);
  }

  const { data, error } = await query;

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json({ events: data });
}

// -----------------------------------------------------------------------
// POST /api/events
// Body: CreateEventBody
// Requires: authenticated user with role = 'host' and ownership of org_id
// -----------------------------------------------------------------------
export async function POST(request: NextRequest) {
  const supabase = await createClient();

  // Verify the user is authenticated
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body: CreateEventBody = await request.json();

  // Validate required fields
  if (!body.org_id || !body.title || !body.starts_at) {
    return Response.json(
      { error: 'Missing required fields: org_id, title, starts_at' },
      { status: 400 }
    );
  }

  // Confirm the caller owns the org
  const { data: org, error: orgError } = await supabase
    .from('organizations')
    .select('id')
    .eq('id', body.org_id)
    .eq('owner_id', user.id)
    .single();

  if (orgError || !org) {
    return Response.json(
      { error: 'Forbidden: you do not own this organization' },
      { status: 403 }
    );
  }

  // Generate a URL-safe slug from the title + timestamp to avoid collisions
  const slug = `${body.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')}-${Date.now()}`;

  const { data: event, error: insertError } = await supabase
    .from('events')
    .insert({
      org_id:           body.org_id,
      title:            body.title,
      slug,
      description:      body.description ?? null,
      cover_image_url:  body.cover_image_url ?? null,
      location:         body.location ?? null,
      venue_name:       body.venue_name ?? null,
      starts_at:        body.starts_at,
      ends_at:          body.ends_at ?? null,
      capacity:         body.capacity ?? null,
      ticket_tiers:     body.ticket_tiers ?? [],
      tags:             body.tags ?? [],
      is_published:     false,
    })
    .select()
    .single();

  if (insertError) {
    return Response.json({ error: insertError.message }, { status: 500 });
  }

  return Response.json({ event }, { status: 201 });
}
