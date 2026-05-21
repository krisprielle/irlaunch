// ============================================================
// IRLaunch — TypeScript types
// Matches every table in supabase/schema.sql
// ============================================================

export type UserRole = 'host' | 'attendee' | 'brand';
export type RsvpStatus = 'confirmed' | 'waitlisted' | 'cancelled';
export type PartnershipStatus = 'pending' | 'active' | 'declined';

// ------------------------------------------------------------
// users
// ------------------------------------------------------------
export interface User {
  id: string;                    // UUID — mirrors auth.users.id
  email: string | null;
  full_name: string | null;
  avatar_url: string | null;
  role: UserRole;
  bio: string | null;
  linkedin_url: string | null;
  created_at: string;
  updated_at: string;
}

// ------------------------------------------------------------
// organizations
// ------------------------------------------------------------
export interface Organization {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  website: string | null;
  industry: string | null;
  size: string | null;
  description: string | null;
  twitter_handle: string | null;
  owner_id: string;
  created_at: string;
  updated_at: string;
}

// ------------------------------------------------------------
// events
// ------------------------------------------------------------

export interface TicketTier {
  name: string;
  price: number;            // in USD cents for precision
  quantity: number | null;  // null = unlimited
  description: string | null;
}

export interface Event {
  id: string;
  org_id: string;
  title: string;
  slug: string;
  description: string | null;
  cover_image_url: string | null;
  location: string | null;
  venue_name: string | null;
  starts_at: string;
  ends_at: string | null;
  capacity: number | null;
  is_published: boolean;
  ticket_tiers: TicketTier[];
  tags: string[];
  created_at: string;
  updated_at: string;
}

// Event with computed/joined fields used in API responses
export interface EventWithDetails extends Event {
  organization?: Organization;
  rsvp_count?: number;
  brand_partnerships?: BrandPartnership[];
}

// ------------------------------------------------------------
// rsvps
// ------------------------------------------------------------
export interface Rsvp {
  id: string;
  event_id: string;
  user_id: string;
  status: RsvpStatus;
  ticket_tier: string | null;
  checked_in_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface RsvpWithUser extends Rsvp {
  user?: Pick<User, 'id' | 'full_name' | 'avatar_url'>;
}

// ------------------------------------------------------------
// brands
// ------------------------------------------------------------

export interface BrandTargetAudience {
  age_range?: string;          // e.g. '18-35'
  interests?: string[];        // e.g. ['fitness', 'tech']
  geographies?: string[];      // e.g. ['US', 'CA']
}

export interface Brand {
  id: string;
  name: string;
  logo_url: string | null;
  industry: string | null;
  description: string | null;
  target_audience: BrandTargetAudience;
  budget_range: string | null;
  contact_email: string;
  website: string | null;
  is_active: boolean;
  owner_id: string | null;
  created_at: string;
  updated_at: string;
}

// ------------------------------------------------------------
// brand_partnerships
// ------------------------------------------------------------
export interface BrandPartnership {
  id: string;
  event_id: string;
  brand_id: string;
  status: PartnershipStatus;
  deal_amount: number | null;
  notes: string | null;
  initiated_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface BrandPartnershipWithDetails extends BrandPartnership {
  brand?: Brand;
  event?: Pick<Event, 'id' | 'title' | 'slug' | 'starts_at' | 'location'>;
}

// ------------------------------------------------------------
// event_attendees_social
// ------------------------------------------------------------
export interface EventAttendeesSocial {
  follower_id: string;
  following_id: string;
  created_at: string;
}

// ------------------------------------------------------------
// analytics_snapshots
// ------------------------------------------------------------
export interface AnalyticsSnapshot {
  id: string;
  event_id: string;
  total_rsvps: number;
  checked_in: number;
  brand_deals_count: number;
  revenue: number;
  snapshot_at: string;
}

// ------------------------------------------------------------
// API request / response shapes
// ------------------------------------------------------------

export interface CreateEventBody {
  org_id: string;
  title: string;
  description?: string;
  cover_image_url?: string;
  location?: string;
  venue_name?: string;
  starts_at: string;
  ends_at?: string;
  capacity?: number;
  ticket_tiers?: TicketTier[];
  tags?: string[];
}

export interface RsvpBody {
  ticket_tier?: string;
}

export interface BrandMatchQuery {
  event_id: string;
}

export interface DashboardData {
  organization: Organization;
  upcoming_events: EventWithDetails[];
  total_rsvps: number;
  total_revenue: number;
  active_brand_deals: number;
  recent_snapshots: AnalyticsSnapshot[];
}

// Utility: Supabase database type map
export interface Database {
  public: {
    Tables: {
      users: { Row: User; Insert: Partial<User>; Update: Partial<User> };
      organizations: {
        Row: Organization;
        Insert: Omit<Organization, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Organization, 'id'>>;
      };
      events: {
        Row: Event;
        Insert: Omit<Event, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Event, 'id'>>;
      };
      rsvps: {
        Row: Rsvp;
        Insert: Omit<Rsvp, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Rsvp, 'id'>>;
      };
      brands: {
        Row: Brand;
        Insert: Omit<Brand, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Brand, 'id'>>;
      };
      brand_partnerships: {
        Row: BrandPartnership;
        Insert: Omit<BrandPartnership, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<BrandPartnership, 'id'>>;
      };
      event_attendees_social: {
        Row: EventAttendeesSocial;
        Insert: Omit<EventAttendeesSocial, 'created_at'>;
        Update: never;
      };
      analytics_snapshots: {
        Row: AnalyticsSnapshot;
        Insert: Omit<AnalyticsSnapshot, 'id'>;
        Update: Partial<Omit<AnalyticsSnapshot, 'id'>>;
      };
    };
  };
}
