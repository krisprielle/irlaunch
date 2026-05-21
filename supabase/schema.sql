-- ============================================================
-- Cove — Core MVP Schema
-- B2B event management platform for startups
--
-- Run this in Supabase SQL Editor.
-- ============================================================


-- ============================================================
-- SECTION 1: ENUMS
-- ============================================================

CREATE TYPE user_role_enum AS ENUM ('host', 'attendee', 'brand');

CREATE TYPE rsvp_status_enum AS ENUM ('confirmed', 'waitlisted', 'cancelled');

CREATE TYPE partnership_status_enum AS ENUM ('pending', 'active', 'declined');


-- ============================================================
-- SECTION 2: USERS
-- One row per Supabase auth user, auto-created on signup.
-- ============================================================

CREATE TABLE IF NOT EXISTS users (
  id              UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email           TEXT,
  full_name       TEXT,
  avatar_url      TEXT,
  role            user_role_enum NOT NULL DEFAULT 'attendee',
  bio             TEXT,
  linkedin_url    TEXT,

  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read their own profile"
  ON users FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON users FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Allow other authenticated users to read basic public profile info
CREATE POLICY "Authenticated users can read public profiles"
  ON users FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE INDEX idx_users_email ON users (email);
CREATE INDEX idx_users_role  ON users (role);


-- ============================================================
-- SECTION 3: ORGANIZATIONS
-- Startup orgs that host events.
-- ============================================================

CREATE TABLE IF NOT EXISTS organizations (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            TEXT NOT NULL,
  slug            TEXT NOT NULL UNIQUE,
  logo_url        TEXT,
  website         TEXT,
  industry        TEXT,                          -- e.g. 'fintech', 'saas', 'wellness'
  size            TEXT,                          -- e.g. '1-10', '11-50', '51-200'
  description     TEXT,
  twitter_handle  TEXT,
  owner_id        UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,

  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;

-- Anyone authenticated can read orgs
CREATE POLICY "Orgs are publicly readable"
  ON organizations FOR SELECT
  USING (auth.role() = 'authenticated');

-- Only the owner can insert/update/delete
CREATE POLICY "Org owners can insert their org"
  ON organizations FOR INSERT
  WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Org owners can update their org"
  ON organizations FOR UPDATE
  USING (auth.uid() = owner_id)
  WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Org owners can delete their org"
  ON organizations FOR DELETE
  USING (auth.uid() = owner_id);

CREATE INDEX idx_organizations_owner_id ON organizations (owner_id);
CREATE INDEX idx_organizations_industry ON organizations (industry);


-- ============================================================
-- SECTION 4: EVENTS
-- ============================================================

CREATE TABLE IF NOT EXISTS events (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id              UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  title               TEXT NOT NULL,
  slug                TEXT NOT NULL UNIQUE,
  description         TEXT,
  cover_image_url     TEXT,
  location            TEXT,                      -- city / full address
  venue_name          TEXT,
  starts_at           TIMESTAMPTZ NOT NULL,
  ends_at             TIMESTAMPTZ,
  capacity            INT,
  is_published        BOOLEAN NOT NULL DEFAULT FALSE,
  ticket_tiers        JSONB DEFAULT '[]',        -- [{name, price, quantity, description}]
  tags                TEXT[] DEFAULT '{}',

  created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE events ENABLE ROW LEVEL SECURITY;

-- Published events are readable by anyone authenticated
CREATE POLICY "Published events are publicly readable"
  ON events FOR SELECT
  USING (is_published = TRUE AND auth.role() = 'authenticated');

-- Hosts (org owners) can read all their events including unpublished drafts
CREATE POLICY "Hosts can read their own org events"
  ON events FOR SELECT
  USING (
    org_id IN (
      SELECT id FROM organizations WHERE owner_id = auth.uid()
    )
  );

CREATE POLICY "Hosts can insert events for their org"
  ON events FOR INSERT
  WITH CHECK (
    org_id IN (
      SELECT id FROM organizations WHERE owner_id = auth.uid()
    )
  );

CREATE POLICY "Hosts can update their own events"
  ON events FOR UPDATE
  USING (
    org_id IN (
      SELECT id FROM organizations WHERE owner_id = auth.uid()
    )
  )
  WITH CHECK (
    org_id IN (
      SELECT id FROM organizations WHERE owner_id = auth.uid()
    )
  );

CREATE POLICY "Hosts can delete their own events"
  ON events FOR DELETE
  USING (
    org_id IN (
      SELECT id FROM organizations WHERE owner_id = auth.uid()
    )
  );

CREATE INDEX idx_events_org_id    ON events (org_id);
CREATE INDEX idx_events_starts_at ON events (starts_at);
CREATE INDEX idx_events_published ON events (is_published);
CREATE INDEX idx_events_tags      ON events USING GIN (tags);
CREATE INDEX idx_events_location  ON events (location);


-- ============================================================
-- SECTION 5: RSVPs
-- ============================================================

CREATE TABLE IF NOT EXISTS rsvps (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id        UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status          rsvp_status_enum NOT NULL DEFAULT 'confirmed',
  ticket_tier     TEXT,                          -- name of chosen tier
  checked_in_at   TIMESTAMPTZ,

  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),

  UNIQUE (event_id, user_id)
);

ALTER TABLE rsvps ENABLE ROW LEVEL SECURITY;

-- Users can see their own RSVPs
CREATE POLICY "Users can read their own RSVPs"
  ON rsvps FOR SELECT
  USING (auth.uid() = user_id);

-- Attendees can see who else RSVP'd to events they're attending (social layer)
CREATE POLICY "Attendees can see co-attendees"
  ON rsvps FOR SELECT
  USING (
    event_id IN (
      SELECT event_id FROM rsvps WHERE user_id = auth.uid() AND status = 'confirmed'
    )
  );

-- Hosts can see all RSVPs for their events
CREATE POLICY "Hosts can read RSVPs for their events"
  ON rsvps FOR SELECT
  USING (
    event_id IN (
      SELECT e.id FROM events e
      JOIN organizations o ON e.org_id = o.id
      WHERE o.owner_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert their own RSVP"
  ON rsvps FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own RSVP"
  ON rsvps FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX idx_rsvps_event_id ON rsvps (event_id);
CREATE INDEX idx_rsvps_user_id  ON rsvps (user_id);
CREATE INDEX idx_rsvps_status   ON rsvps (status);


-- ============================================================
-- SECTION 6: BRANDS
-- Sponsor / partner brands.
-- ============================================================

CREATE TABLE IF NOT EXISTS brands (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name                TEXT NOT NULL,
  logo_url            TEXT,
  industry            TEXT,
  description         TEXT,
  target_audience     JSONB DEFAULT '{}',        -- {age_range, interests, geographies}
  budget_range        TEXT,                      -- e.g. '$1k–$5k', '$5k–$20k', '$20k+'
  contact_email       TEXT NOT NULL,
  website             TEXT,
  is_active           BOOLEAN NOT NULL DEFAULT TRUE,
  owner_id            UUID REFERENCES users(id) ON DELETE SET NULL,

  created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE brands ENABLE ROW LEVEL SECURITY;

-- Active brands are readable by all authenticated users (hosts need to browse them)
CREATE POLICY "Active brands are publicly readable"
  ON brands FOR SELECT
  USING (is_active = TRUE AND auth.role() = 'authenticated');

CREATE POLICY "Brand owners can manage their brand"
  ON brands FOR ALL
  USING (auth.uid() = owner_id)
  WITH CHECK (auth.uid() = owner_id);

CREATE INDEX idx_brands_industry ON brands (industry);
CREATE INDEX idx_brands_is_active ON brands (is_active);


-- ============================================================
-- SECTION 7: BRAND PARTNERSHIPS
-- Connections between brands and events.
-- ============================================================

CREATE TABLE IF NOT EXISTS brand_partnerships (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id        UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  brand_id        UUID NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
  status          partnership_status_enum NOT NULL DEFAULT 'pending',
  deal_amount     NUMERIC(12, 2),
  notes           TEXT,
  initiated_by    UUID REFERENCES users(id) ON DELETE SET NULL,

  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),

  UNIQUE (event_id, brand_id)
);

ALTER TABLE brand_partnerships ENABLE ROW LEVEL SECURITY;

-- Hosts can see partnerships for their events
CREATE POLICY "Hosts can read partnerships for their events"
  ON brand_partnerships FOR SELECT
  USING (
    event_id IN (
      SELECT e.id FROM events e
      JOIN organizations o ON e.org_id = o.id
      WHERE o.owner_id = auth.uid()
    )
  );

-- Brand owners can see their own partnerships
CREATE POLICY "Brand owners can read their partnerships"
  ON brand_partnerships FOR SELECT
  USING (
    brand_id IN (
      SELECT id FROM brands WHERE owner_id = auth.uid()
    )
  );

CREATE POLICY "Hosts can create partnerships"
  ON brand_partnerships FOR INSERT
  WITH CHECK (
    event_id IN (
      SELECT e.id FROM events e
      JOIN organizations o ON e.org_id = o.id
      WHERE o.owner_id = auth.uid()
    )
  );

CREATE POLICY "Hosts and brand owners can update partnerships"
  ON brand_partnerships FOR UPDATE
  USING (
    event_id IN (
      SELECT e.id FROM events e
      JOIN organizations o ON e.org_id = o.id
      WHERE o.owner_id = auth.uid()
    )
    OR
    brand_id IN (
      SELECT id FROM brands WHERE owner_id = auth.uid()
    )
  );

CREATE INDEX idx_brand_partnerships_event_id ON brand_partnerships (event_id);
CREATE INDEX idx_brand_partnerships_brand_id ON brand_partnerships (brand_id);
CREATE INDEX idx_brand_partnerships_status   ON brand_partnerships (status);


-- ============================================================
-- SECTION 8: EVENT ATTENDEE SOCIAL GRAPH
-- Follow/connect with other attendees at the same events.
-- ============================================================

CREATE TABLE IF NOT EXISTS event_attendees_social (
  follower_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  following_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),

  PRIMARY KEY (follower_id, following_id),
  CHECK (follower_id <> following_id)
);

ALTER TABLE event_attendees_social ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read their own social connections"
  ON event_attendees_social FOR SELECT
  USING (auth.uid() = follower_id OR auth.uid() = following_id);

CREATE POLICY "Users can follow others"
  ON event_attendees_social FOR INSERT
  WITH CHECK (auth.uid() = follower_id);

CREATE POLICY "Users can unfollow"
  ON event_attendees_social FOR DELETE
  USING (auth.uid() = follower_id);

CREATE INDEX idx_social_follower_id  ON event_attendees_social (follower_id);
CREATE INDEX idx_social_following_id ON event_attendees_social (following_id);


-- ============================================================
-- SECTION 9: ANALYTICS SNAPSHOTS
-- Point-in-time snapshots per event (updated by trigger on RSVP).
-- ============================================================

CREATE TABLE IF NOT EXISTS analytics_snapshots (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id            UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  total_rsvps         INT NOT NULL DEFAULT 0,
  checked_in          INT NOT NULL DEFAULT 0,
  brand_deals_count   INT NOT NULL DEFAULT 0,
  revenue             NUMERIC(12, 2) NOT NULL DEFAULT 0,
  snapshot_at         TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE analytics_snapshots ENABLE ROW LEVEL SECURITY;

-- Only hosts can read analytics for their events
CREATE POLICY "Hosts can read analytics for their events"
  ON analytics_snapshots FOR SELECT
  USING (
    event_id IN (
      SELECT e.id FROM events e
      JOIN organizations o ON e.org_id = o.id
      WHERE o.owner_id = auth.uid()
    )
  );

CREATE INDEX idx_analytics_event_id    ON analytics_snapshots (event_id);
CREATE INDEX idx_analytics_snapshot_at ON analytics_snapshots (snapshot_at DESC);


-- ============================================================
-- SECTION 10: TRIGGERS
-- ============================================================

-- 10a. Auto-update updated_at on all mutable tables
-- ---------------------------------------------------------

CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER organizations_updated_at
  BEFORE UPDATE ON organizations
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER events_updated_at
  BEFORE UPDATE ON events
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER rsvps_updated_at
  BEFORE UPDATE ON rsvps
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER brands_updated_at
  BEFORE UPDATE ON brands
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER brand_partnerships_updated_at
  BEFORE UPDATE ON brand_partnerships
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();


-- 10b. Auto-create user row on Supabase Auth signup
-- ---------------------------------------------------------

CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();


-- 10c. Auto-update analytics snapshot on RSVP insert/update
-- ---------------------------------------------------------

CREATE OR REPLACE FUNCTION refresh_analytics_snapshot()
RETURNS TRIGGER AS $$
DECLARE
  v_event_id UUID;
  v_total_rsvps INT;
  v_checked_in INT;
  v_brand_deals_count INT;
  v_revenue NUMERIC(12, 2);
BEGIN
  -- Determine which event was affected
  IF TG_OP = 'DELETE' THEN
    v_event_id := OLD.event_id;
  ELSE
    v_event_id := NEW.event_id;
  END IF;

  -- Count confirmed RSVPs
  SELECT COUNT(*) INTO v_total_rsvps
  FROM rsvps
  WHERE event_id = v_event_id AND status = 'confirmed';

  -- Count check-ins
  SELECT COUNT(*) INTO v_checked_in
  FROM rsvps
  WHERE event_id = v_event_id AND checked_in_at IS NOT NULL;

  -- Count active brand deals
  SELECT COUNT(*) INTO v_brand_deals_count
  FROM brand_partnerships
  WHERE event_id = v_event_id AND status = 'active';

  -- Sum revenue from active brand deals
  SELECT COALESCE(SUM(deal_amount), 0) INTO v_revenue
  FROM brand_partnerships
  WHERE event_id = v_event_id AND status = 'active';

  -- Upsert latest snapshot (one row per event — replace on same event)
  INSERT INTO analytics_snapshots
    (event_id, total_rsvps, checked_in, brand_deals_count, revenue, snapshot_at)
  VALUES
    (v_event_id, v_total_rsvps, v_checked_in, v_brand_deals_count, v_revenue, now());

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER rsvps_analytics_snapshot
  AFTER INSERT OR UPDATE OR DELETE ON rsvps
  FOR EACH ROW EXECUTE FUNCTION refresh_analytics_snapshot();


-- ============================================================
-- Done. Run supabase/seed.sql next for demo data.
-- ============================================================
