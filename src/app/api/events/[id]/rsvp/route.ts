// POST /api/events/[id]/rsvp
// Creates or updates the calling user's RSVP for an event.
// Respects capacity limits — waitlists when full.

import { NextRequest } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import type { RsvpBody } from '@/types';

export async function POST(
  request: NextRequest,
  ctx: RouteContext<'/api/events/[id]/rsvp'>
) {
  const supabase = await createClient();
  const { id: eventId } = await ctx.params;

  // Auth check
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Fetch the event to check capacity
  const { data: event, error: eventError } = await supabase
    .from('events')
    .select('id, capacity, is_published')
    .eq('id', eventId)
    .single();

  if (eventError || !event) {
    return Response.json({ error: 'Event not found' }, { status: 404 });
  }

  const typedEvent = event as { id: string; capacity: number | null; is_published: boolean };

  if (!typedEvent.is_published) {
    return Response.json({ error: 'Event is not published' }, { status: 400 });
  }

  const body: RsvpBody = await request.json().catch(() => ({}));

  // Determine status based on capacity
  let status: 'confirmed' | 'waitlisted' = 'confirmed';

  if (typedEvent.capacity !== null) {
    const { count, error: countError } = await supabase
      .from('rsvps')
      .select('id', { count: 'exact', head: true })
      .eq('event_id', eventId)
      .eq('status', 'confirmed');

    if (countError) {
      return Response.json({ error: 'Failed to check capacity' }, { status: 500 });
    }

    if ((count ?? 0) >= typedEvent.capacity!) {
      status = 'waitlisted';
    }
  }

  // Upsert the RSVP (one RSVP per user per event enforced by DB unique constraint)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: rsvp, error: upsertError } = await (supabase as any)
    .from('rsvps')
    .upsert(
      {
        event_id:    eventId,
        user_id:     user.id,
        status,
        ticket_tier: body.ticket_tier ?? null,
      },
      { onConflict: 'event_id,user_id' }
    )
    .select()
    .single();

  if (upsertError) {
    return Response.json({ error: upsertError.message }, { status: 500 });
  }

  return Response.json({ rsvp }, { status: 201 });
}
