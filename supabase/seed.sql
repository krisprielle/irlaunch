-- ============================================================
-- Cove — Demo Seed Data
-- For a16z demo. Run AFTER schema.sql.
-- Assumes no conflicting rows exist.
-- ============================================================


-- ============================================================
-- USERS (hosts for orgs + a few attendees)
-- Note: In production, auth.users rows are created by Supabase Auth.
-- For seeding locally, insert directly into public.users.
-- ============================================================

INSERT INTO public.users (id, email, full_name, avatar_url, role) VALUES
  ('00000000-0000-0000-0000-000000000001', 'maya@arcpay.io',         'Maya Okonkwo',    'https://i.pravatar.cc/150?img=47', 'host'),
  ('00000000-0000-0000-0000-000000000002', 'derek@bloomwell.co',     'Derek Huang',     'https://i.pravatar.cc/150?img=11', 'host'),
  ('00000000-0000-0000-0000-000000000003', 'sarah@stackforge.dev',   'Sarah Castellano','https://i.pravatar.cc/150?img=23', 'host'),
  ('00000000-0000-0000-0000-000000000004', 'james.liu@gmail.com',    'James Liu',       'https://i.pravatar.cc/150?img=33', 'attendee'),
  ('00000000-0000-0000-0000-000000000005', 'priya.nair@pm.me',       'Priya Nair',      'https://i.pravatar.cc/150?img=5',  'attendee'),
  ('00000000-0000-0000-0000-000000000006', 'alex.morgan@hey.com',    'Alex Morgan',     'https://i.pravatar.cc/150?img=60', 'attendee'),
  ('00000000-0000-0000-0000-000000000007', 'brand@nike.com',         'Nike Partnerships','https://i.pravatar.cc/150?img=8', 'brand'),
  ('00000000-0000-0000-0000-000000000008', 'partnerships@notion.so', 'Notion Events',   'https://i.pravatar.cc/150?img=9',  'brand'),
  ('00000000-0000-0000-0000-000000000009', 'events@stripe.com',      'Stripe Startups', 'https://i.pravatar.cc/150?img=10', 'brand');


-- ============================================================
-- ORGANIZATIONS
-- ============================================================

INSERT INTO public.organizations
  (id, name, slug, logo_url, website, industry, size, description, owner_id)
VALUES
  (
    '10000000-0000-0000-0000-000000000001',
    'ArcPay',
    'arcpay',
    'https://placehold.co/200x200/0A0A0A/FFFFFF?text=ArcPay',
    'https://arcpay.io',
    'fintech',
    '11-50',
    'Next-generation payment infrastructure for modern marketplaces. Series A, backed by a16z and Ribbit Capital.',
    '00000000-0000-0000-0000-000000000001'
  ),
  (
    '10000000-0000-0000-0000-000000000002',
    'BloomWell',
    'bloomwell',
    'https://placehold.co/200x200/0A0A0A/FFFFFF?text=BloomWell',
    'https://bloomwell.co',
    'wellness',
    '1-10',
    'Personalized preventative wellness platform combining biomarker tracking with evidence-based coaching. Pre-seed.',
    '00000000-0000-0000-0000-000000000002'
  ),
  (
    '10000000-0000-0000-0000-000000000003',
    'StackForge',
    'stackforge',
    'https://placehold.co/200x200/0A0A0A/FFFFFF?text=StackForge',
    'https://stackforge.dev',
    'saas',
    '11-50',
    'Dev-tool platform that makes infrastructure as intuitive as a spreadsheet. Seed round from Y Combinator W24.',
    '00000000-0000-0000-0000-000000000003'
  );


-- ============================================================
-- EVENTS  (2 per org, across NY, LA, SF, Austin)
-- ============================================================

INSERT INTO public.events
  (id, org_id, title, slug, description, cover_image_url, location, venue_name,
   starts_at, ends_at, capacity, is_published, ticket_tiers, tags)
VALUES
  -- ArcPay — NY
  (
    '20000000-0000-0000-0000-000000000001',
    '10000000-0000-0000-0000-000000000001',
    'The Future of Embedded Finance',
    'the-future-of-embedded-finance',
    'An evening of deep-dives into how embedded payments are reshaping the $5T marketplace economy. '
    || 'Speakers from Stripe, Adyen, and top fintech founders. Drinks + networking after the panel.',
    'https://images.unsplash.com/photo-1559523182-a284c3fb7cff?w=1200',
    'New York, NY',
    'The William Vale',
    '2026-06-12 18:30:00+00',
    '2026-06-12 22:00:00+00',
    200,
    TRUE,
    '[
      {"name": "General Admission", "price": 0,    "quantity": 150, "description": "Standing + panel access"},
      {"name": "Founder Table",     "price": 9900, "quantity": 50,  "description": "Reserved seating, pre-event dinner"}
    ]',
    ARRAY['fintech', 'payments', 'marketplace', 'networking', 'enterprise']
  ),

  -- ArcPay — SF
  (
    '20000000-0000-0000-0000-000000000002',
    '10000000-0000-0000-0000-000000000001',
    'ArcPay Dev Day — SF',
    'arcpay-dev-day-sf',
    'A hands-on full-day workshop for engineers building on ArcPay. '
    || 'Cover: SDK deep-dives, live debugging, and a hackathon with $10k in prizes.',
    'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=1200',
    'San Francisco, CA',
    'Galvanize SF',
    '2026-07-08 09:00:00+00',
    '2026-07-08 20:00:00+00',
    120,
    TRUE,
    '[
      {"name": "Developer Pass", "price": 0, "quantity": 120, "description": "All sessions + lunch included"}
    ]',
    ARRAY['fintech', 'developer', 'api', 'hackathon', 'saas', 'payments']
  ),

  -- BloomWell — LA
  (
    '20000000-0000-0000-0000-000000000003',
    '10000000-0000-0000-0000-000000000002',
    'Longevity Summit LA',
    'longevity-summit-la',
    'Where the science of longevity meets the startup ecosystem. '
    || 'Join 300 founders, investors, and researchers exploring how personalized medicine '
    || 'and biotech will reshape healthcare over the next decade.',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200',
    'Los Angeles, CA',
    'Soho House West Hollywood',
    '2026-06-22 14:00:00+00',
    '2026-06-22 21:00:00+00',
    300,
    TRUE,
    '[
      {"name": "General",           "price": 4900,  "quantity": 200, "description": "All talks + wellness expo"},
      {"name": "VIP Biohacker",     "price": 19900, "quantity": 50,  "description": "VIP lounge, biomarker testing session, speaker dinners"},
      {"name": "Investor Pass",     "price": 0,     "quantity": 50,  "description": "Complimentary for accredited investors — apply via website"}
    ]',
    ARRAY['wellness', 'longevity', 'biotech', 'health', 'investing', 'nutrition']
  ),

  -- BloomWell — Austin
  (
    '20000000-0000-0000-0000-000000000004',
    '10000000-0000-0000-0000-000000000002',
    'BloomWell Community Run — Austin',
    'bloomwell-community-run-austin',
    'Start your Sunday right. BloomWell is hosting a 5K community run through Barton Springs, '
    || 'followed by a recovery session with BloomWell coaches and free biomarker screenings.',
    'https://images.unsplash.com/photo-1502904550040-7534597429ae?w=1200',
    'Austin, TX',
    'Barton Springs Pool',
    '2026-07-19 07:30:00+00',
    '2026-07-19 11:00:00+00',
    400,
    TRUE,
    '[
      {"name": "Runner", "price": 1500, "quantity": 400, "description": "Race bib, t-shirt, recovery session"}
    ]',
    ARRAY['wellness', 'fitness', 'running', 'community', 'nutrition', 'health']
  ),

  -- StackForge — SF
  (
    '20000000-0000-0000-0000-000000000005',
    '10000000-0000-0000-0000-000000000003',
    'Infrastructure as Code — The Next Era',
    'infrastructure-as-code-next-era',
    'StackForge presents a full-afternoon conference on how modern teams are ditching legacy DevOps '
    || 'toolchains for AI-assisted infrastructure. Panel: founders from Vercel, Railway, Render, and StackForge.',
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200',
    'San Francisco, CA',
    'GitHub HQ',
    '2026-07-15 13:00:00+00',
    '2026-07-15 20:00:00+00',
    250,
    TRUE,
    '[
      {"name": "General Admission", "price": 0,    "quantity": 200, "description": "All talks, networking happy hour"},
      {"name": "Startup Spotlight", "price": 29900, "quantity": 50,  "description": "Demo table + featured listing on StackForge marketplace"}
    ]',
    ARRAY['developer', 'devops', 'infrastructure', 'saas', 'ai', 'open-source']
  ),

  -- StackForge — NY (draft — not yet published)
  (
    '20000000-0000-0000-0000-000000000006',
    '10000000-0000-0000-0000-000000000003',
    'StackForge NYC Roadshow',
    'stackforge-nyc-roadshow',
    'Bringing the StackForge platform to NYC founders. Invite-only preview of our upcoming enterprise tier.',
    'https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=1200',
    'New York, NY',
    'Primary Williamsburg',
    '2026-08-05 18:00:00+00',
    '2026-08-05 21:00:00+00',
    80,
    FALSE,          -- draft
    '[
      {"name": "Invite Only", "price": 0, "quantity": 80, "description": "Invitation required"}
    ]',
    ARRAY['developer', 'saas', 'enterprise', 'networking']
  );


-- ============================================================
-- BRANDS
-- ============================================================

INSERT INTO public.brands
  (id, name, logo_url, industry, description, target_audience,
   budget_range, contact_email, website, is_active, owner_id)
VALUES
  (
    '30000000-0000-0000-0000-000000000001',
    'Nike',
    'https://placehold.co/200x200/111111/FFFFFF?text=Nike',
    'sportswear',
    'The world''s leading athletic footwear and apparel brand.',
    '{"age_range": "18-40", "interests": ["fitness", "running", "wellness", "community"], "geographies": ["US"]}',
    '$20k+',
    'brand@nike.com',
    'https://nike.com',
    TRUE,
    '00000000-0000-0000-0000-000000000007'
  ),
  (
    '30000000-0000-0000-0000-000000000002',
    'Notion',
    'https://placehold.co/200x200/111111/FFFFFF?text=Notion',
    'saas',
    'The connected workspace where better, faster work happens.',
    '{"age_range": "22-45", "interests": ["developer", "saas", "productivity", "startup"], "geographies": ["US", "EU"]}',
    '$5k–$20k',
    'partnerships@notion.so',
    'https://notion.so',
    TRUE,
    '00000000-0000-0000-0000-000000000008'
  ),
  (
    '30000000-0000-0000-0000-000000000003',
    'Athletic Greens',
    'https://placehold.co/200x200/2E7D32/FFFFFF?text=AG1',
    'wellness',
    'AG1 — comprehensive daily nutrition in a single scoop.',
    '{"age_range": "25-45", "interests": ["wellness", "longevity", "fitness", "nutrition", "health"], "geographies": ["US", "CA", "AU"]}',
    '$5k–$20k',
    'partnerships@athleticgreens.com',
    'https://athleticgreens.com',
    TRUE,
    NULL
  ),
  (
    '30000000-0000-0000-0000-000000000004',
    'Stripe',
    'https://placehold.co/200x200/6772E5/FFFFFF?text=Stripe',
    'fintech',
    'Financial infrastructure platform for businesses of all sizes.',
    '{"age_range": "22-45", "interests": ["fintech", "developer", "payments", "startup", "api", "saas"], "geographies": ["US", "EU"]}',
    '$20k+',
    'events@stripe.com',
    'https://stripe.com',
    TRUE,
    '00000000-0000-0000-0000-000000000009'
  ),
  (
    '30000000-0000-0000-0000-000000000005',
    'Apple',
    'https://placehold.co/200x200/1C1C1E/FFFFFF?text=Apple',
    'consumer tech',
    'Apple creates technology that empowers people and enriches lives.',
    '{"age_range": "18-55", "interests": ["developer", "ai", "consumer tech", "saas", "enterprise"], "geographies": ["US"]}',
    '$20k+',
    'developer-events@apple.com',
    'https://apple.com',
    TRUE,
    NULL
  );


-- ============================================================
-- RSVPs
-- ============================================================

INSERT INTO public.rsvps (event_id, user_id, status, ticket_tier) VALUES
  -- Future of Embedded Finance (NY)
  ('20000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000004', 'confirmed',   'General Admission'),
  ('20000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000005', 'confirmed',   'Founder Table'),
  ('20000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000006', 'confirmed',   'General Admission'),

  -- ArcPay Dev Day SF
  ('20000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000004', 'confirmed',   'Developer Pass'),
  ('20000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000006', 'confirmed',   'Developer Pass'),

  -- Longevity Summit LA
  ('20000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000005', 'confirmed',   'VIP Biohacker'),
  ('20000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000006', 'confirmed',   'General'),
  ('20000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000004', 'waitlisted',  'Investor Pass'),

  -- BloomWell Run Austin
  ('20000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000005', 'confirmed',   'Runner'),
  ('20000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000006', 'confirmed',   'Runner'),

  -- Infrastructure as Code SF
  ('20000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000004', 'confirmed',   'General Admission'),
  ('20000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000005', 'confirmed',   'Startup Spotlight'),
  ('20000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000006', 'confirmed',   'General Admission');


-- ============================================================
-- BRAND PARTNERSHIPS
-- ============================================================

INSERT INTO public.brand_partnerships
  (event_id, brand_id, status, deal_amount, notes)
VALUES
  -- Future of Embedded Finance — Stripe (headline sponsor, active)
  (
    '20000000-0000-0000-0000-000000000001',
    '30000000-0000-0000-0000-000000000004',
    'active',
    25000.00,
    'Headline sponsor. Logo on all materials, 5-min keynote slot, branded happy hour.'
  ),
  -- Future of Embedded Finance — Apple (active)
  (
    '20000000-0000-0000-0000-000000000001',
    '30000000-0000-0000-0000-000000000005',
    'active',
    12000.00,
    'Swag table + developer session branding.'
  ),
  -- ArcPay Dev Day — Notion (active)
  (
    '20000000-0000-0000-0000-000000000002',
    '30000000-0000-0000-0000-000000000002',
    'active',
    8500.00,
    'Notion workspace templates distributed to all attendees, logo on lanyards.'
  ),
  -- Longevity Summit — Athletic Greens (active, very well-matched)
  (
    '20000000-0000-0000-0000-000000000003',
    '30000000-0000-0000-0000-000000000003',
    'active',
    15000.00,
    'AG1 sampling station, branded hydration area, product in VIP swag bags.'
  ),
  -- Longevity Summit — Nike (pending)
  (
    '20000000-0000-0000-0000-000000000003',
    '30000000-0000-0000-0000-000000000001',
    'pending',
    NULL,
    'Exploring branded activewear gifting for VIP tier. Follow up scheduled.'
  ),
  -- BloomWell Run — Nike (active)
  (
    '20000000-0000-0000-0000-000000000004',
    '30000000-0000-0000-0000-000000000001',
    'active',
    7500.00,
    'Nike pacing groups, branded start gate, shoe raffle at finish line.'
  ),
  -- BloomWell Run — Athletic Greens (active)
  (
    '20000000-0000-0000-0000-000000000004',
    '30000000-0000-0000-0000-000000000003',
    'active',
    5000.00,
    'Recovery booth with AG1 samples and personalized nutrition consults.'
  ),
  -- Infrastructure as Code — Notion (pending)
  (
    '20000000-0000-0000-0000-000000000005',
    '30000000-0000-0000-0000-000000000002',
    'pending',
    NULL,
    'Notion for Startups credits offer to all attendees. Reviewing terms.'
  ),
  -- Infrastructure as Code — Stripe (active)
  (
    '20000000-0000-0000-0000-000000000005',
    '30000000-0000-0000-0000-000000000004',
    'active',
    10000.00,
    'Stripe Atlas credits table, 10-minute developer talk on Stripe billing APIs.'
  );


-- ============================================================
-- SOCIAL CONNECTIONS
-- ============================================================

INSERT INTO public.event_attendees_social (follower_id, following_id) VALUES
  ('00000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000005'),
  ('00000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000004'),
  ('00000000-0000-0000-0000-000000000006', '00000000-0000-0000-0000-000000000004');


-- ============================================================
-- ANALYTICS SNAPSHOTS (initial snapshots)
-- ============================================================

INSERT INTO public.analytics_snapshots
  (event_id, total_rsvps, checked_in, brand_deals_count, revenue, snapshot_at)
VALUES
  ('20000000-0000-0000-0000-000000000001', 3,  0, 2, 37000.00, now()),
  ('20000000-0000-0000-0000-000000000002', 2,  0, 1,  8500.00, now()),
  ('20000000-0000-0000-0000-000000000003', 3,  0, 1, 15000.00, now()),
  ('20000000-0000-0000-0000-000000000004', 2,  0, 2, 12500.00, now()),
  ('20000000-0000-0000-0000-000000000005', 3,  0, 2, 10000.00, now());


-- ============================================================
-- Done.
-- ============================================================
