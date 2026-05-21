// GET /api/events/[id]
// Returns a single event with RSVP count and brand partnerships.

import { NextRequest } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(
  _req: NextRequest,
  ctx: RouteContext<'/api/events/[id]'>
) {
  const supabase = await createClient();
  const { id } = await ctx.params;

  // Fetch the event with org details
  const { data: event, error: eventError } = await supabase
    .from('events')
    .select(`
      *,
      organization:organizations (id, name, slug, logo_url, industry, website)
    `)
    .eq('id', id)
    .single();

  if (eventError || !event) {
    return Response.json({ error: 'Event not found' }, { status: 404 });
  }

  // Count confirmed RSVPs
  const { count: rsvpCount, error: rsvpError } = await supabase
    .from('rsvps')
    .select('id', { count: 'exact', head: true })
    .eq('event_id', id)
    .eq('status', 'confirmed');

  // Fetch brand partnerships with brand info
  const { data: partnerships, error: partnershipsError } = await supabase
    .from('brand_partnerships')
    .select(`
      *,
      brand:brands (id, name, logo_url, industry, description, budget_range)
    `)
    .eq('event_id', id);

  if (rsvpError || partnershipsError) {
    return Response.json({ error: 'Failed to fetch event details' }, { status: 500 });
  }

  return Response.json({
    event: {
      ...(event as Record<string, unknown>),
      rsvp_count: rsvpCount ?? 0,
      brand_partnerships: partnerships ?? [],
    },
  });
}
