// GET /api/brands
// List active brands available for partnership.
// Query params:
//   industry — filter by industry (exact match)
//   budget   — filter by budget_range (exact match)

import { NextRequest } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  const supabase = await createClient();

  // Auth check — only authenticated users can browse brands
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = request.nextUrl;
  const industry = searchParams.get('industry');
  const budget   = searchParams.get('budget');

  let query = supabase
    .from('brands')
    .select('*')
    .eq('is_active', true)
    .order('name', { ascending: true });

  if (industry) {
    query = query.eq('industry', industry);
  }

  if (budget) {
    query = query.eq('budget_range', budget);
  }

  const { data, error } = await query;

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json({ brands: data });
}
