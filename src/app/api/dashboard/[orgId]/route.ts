// GET /api/dashboard/[orgId]
// Host dashboard — upcoming events, totals, brand deals, recent analytics.

import { NextRequest } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(
  _req: NextRequest,
  ctx: RouteContext<'/api/dashboard/[orgId]'>
) {
  const supabase = await createClient();
  const { orgId } = await ctx.params;

  // Auth check
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Verify caller owns this org
  const { data: organization, error: orgError } = await supabase
    .from('organizations')
    .select('*')
    .eq('id', orgId)
    .eq('owner_id', user.id)
    .single();

  if (orgError || !organization) {
    return Response.json(
      { error: 'Forbidden or organization not found' },
      { status: 403 }
    );
  }

  // Upcoming published events for this org (next 90 days)
  const now = new Date().toISOString();
  const in90Days = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString();

  const { data: upcomingEvents, error: eventsError } = await supabase
    .from('events')
    .select(`
      *,
      rsvps(count)
    `)
    .eq('org_id', orgId)
    .eq('is_published', true)
    .gte('starts_at', now)
    .lte('starts_at', in90Days)
    .order('starts_at', { ascending: true });

  if (eventsError) {
    return Response.json({ error: eventsError.message }, { status: 500 });
  }

  // All events for this org (for aggregate stats)
  const { data: allEvents, error: allEventsError } = await supabase
    .from('events')
    .select('id')
    .eq('org_id', orgId);

  if (allEventsError) {
    return Response.json({ error: allEventsError.message }, { status: 500 });
  }

  const eventIds = (allEvents ?? []).map((e: { id: string }) => e.id);

  // Aggregate RSVP totals
  const { count: totalRsvps } = await supabase
    .from('rsvps')
    .select('id', { count: 'exact', head: true })
    .in('event_id', eventIds.length ? eventIds : [''])
    .eq('status', 'confirmed');

  // Active brand deals + revenue
  const { data: activeDeals } = await supabase
    .from('brand_partnerships')
    .select('deal_amount')
    .in('event_id', eventIds.length ? eventIds : [''])
    .eq('status', 'active');

  const totalRevenue = (activeDeals ?? []).reduce(
    (sum: number, deal: { deal_amount: number | null }) =>
      sum + (deal.deal_amount ?? 0),
    0
  );

  // Recent analytics snapshots (latest per event)
  const { data: recentSnapshots } = await supabase
    .from('analytics_snapshots')
    .select('*')
    .in('event_id', eventIds.length ? eventIds : [''])
    .order('snapshot_at', { ascending: false })
    .limit(20);

  return Response.json({
    organization,
    upcoming_events: upcomingEvents ?? [],
    total_rsvps:          totalRsvps  ?? 0,
    total_revenue:        totalRevenue,
    active_brand_deals:   (activeDeals ?? []).length,
    recent_snapshots:     recentSnapshots ?? [],
  });
}
