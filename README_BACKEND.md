# Cove — Backend Setup

## Prerequisites

- Supabase project created at [supabase.com](https://supabase.com)
- `.env.local` in the project root containing:

```
NEXT_PUBLIC_SUPABASE_URL=https://<your-project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>
```

---

## Running Migrations

### Option A — Supabase SQL Editor (quickest)

1. Open your project at [app.supabase.com](https://app.supabase.com)
2. Go to **SQL Editor** → **New query**
3. Paste the contents of `supabase/schema.sql` and click **Run**
4. Paste the contents of `supabase/seed.sql` and click **Run**

### Option B — Supabase CLI

```bash
# Install the CLI (once)
brew install supabase/tap/supabase

# Link to your project
supabase link --project-ref <your-project-ref>

# Push the schema
supabase db push

# Or run a specific file
supabase db execute --file supabase/schema.sql
supabase db execute --file supabase/seed.sql
```

### Option C — Local dev with Docker

```bash
supabase start                  # spins up local Postgres + Studio
supabase db reset               # applies all migrations + seed
```

---

## API Routes

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/events` | List published events. Filters: `?location=SF&date=2026-06-01&tags=fintech,saas` |
| POST | `/api/events` | Create event (host only) |
| GET | `/api/events/[id]` | Single event with RSVP count + brand partnerships |
| POST | `/api/events/[id]/rsvp` | RSVP to an event (auto-waitlists when full) |
| GET | `/api/brands` | List active brands. Filters: `?industry=fintech&budget=$5k–$20k` |
| POST | `/api/brands/match` | Get brand suggestions for an event `{ event_id }` |
| GET | `/api/dashboard/[orgId]` | Host dashboard data |

All routes require an authenticated Supabase session (pass the session cookie or `Authorization: Bearer <token>`).

---

## Local Development

```bash
bun install
bun dev
```
