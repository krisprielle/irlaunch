// POST /api/agent
// Runs the IRLaunch agentic planning loop via Claude claude-sonnet-4-6.
// Body: { messages: AnthropicMessage[], startup: StartupContext }
// Returns: { response: string, plan?: EventPlan }

import Anthropic from '@anthropic-ai/sdk'
import { NextRequest } from 'next/server'

// ── CORS helpers ──────────────────────────────────────────────────────────────

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS_HEADERS })
}

// ── Types ─────────────────────────────────────────────────────────────────────

interface StartupContext {
  name: string
  city: string
  date: string
  budget: number
  audience: string[]
}

interface EventPlan {
  eventName: string
  date: string
  venue: { name: string; type: string; price: string }
  sponsors: { name: string; budget: string; fitScore: number }[]
  catering: { vendor: string; style: string; perHead: string }[]
  timeline: { time: string; activity: string }[]
  totalBudget: number
  sponsorshipCoverage: number
}

// ── Tool definitions ──────────────────────────────────────────────────────────

const TOOLS: Anthropic.Tool[] = [
  {
    name: 'search_venues',
    description:
      'Search for available event venues that match the given city, capacity, and budget. Returns a ranked list of venue options.',
    input_schema: {
      type: 'object' as const,
      properties: {
        city: { type: 'string', description: 'City where the event will be held' },
        capacity: { type: 'number', description: 'Minimum guest capacity required' },
        date: { type: 'string', description: 'Preferred event date' },
        budget: { type: 'number', description: 'Maximum venue budget in USD' },
      },
      required: ['city', 'capacity', 'date', 'budget'],
    },
  },
  {
    name: 'match_brands',
    description:
      'Find brand sponsors whose target audience aligns with the startup event. Returns brand matches with fit scores.',
    input_schema: {
      type: 'object' as const,
      properties: {
        startup_description: {
          type: 'string',
          description: 'What the startup does and its product category',
        },
        audience_tags: {
          type: 'array',
          items: { type: 'string' },
          description: 'List of audience descriptor tags, e.g. ["founders", "investors"]',
        },
        budget: {
          type: 'number',
          description: 'Event budget in USD',
        },
      },
      required: ['startup_description', 'audience_tags', 'budget'],
    },
  },
  {
    name: 'source_catering',
    description:
      'Find catering vendors in the given city that can serve the event headcount within budget.',
    input_schema: {
      type: 'object' as const,
      properties: {
        city: { type: 'string', description: 'City where catering is needed' },
        headcount: { type: 'number', description: 'Number of guests to feed' },
        dietary_notes: {
          type: 'string',
          description: 'Any dietary requirements or restrictions (optional)',
        },
        budget: { type: 'number', description: 'Maximum catering budget in USD' },
      },
      required: ['city', 'headcount', 'budget'],
    },
  },
  {
    name: 'create_event_plan',
    description:
      'Assemble a complete, structured event plan from confirmed venue, sponsor, and catering selections.',
    input_schema: {
      type: 'object' as const,
      properties: {
        startup_name: { type: 'string', description: 'Name of the startup hosting the event' },
        event_date: { type: 'string', description: 'Confirmed event date' },
        venue_id: { type: 'string', description: 'ID of the selected venue' },
        brand_ids: {
          type: 'array',
          items: { type: 'string' },
          description: 'IDs of confirmed sponsor brands',
        },
        catering_id: { type: 'string', description: 'ID of the selected catering option' },
        headcount: { type: 'number', description: 'Final confirmed guest headcount' },
        total_budget: { type: 'number', description: 'Total event budget in USD' },
      },
      required: ['startup_name', 'event_date', 'venue_id', 'brand_ids', 'catering_id', 'headcount', 'total_budget'],
    },
  },
]

// ── Mock venue data keyed by city ─────────────────────────────────────────────

const VENUE_DATA: Record<string, { id: string; name: string; type: string; capacity: number; pricePerNight: number; vibe: string }[]> = {
  'san francisco': [
    { id: 'battery-sf', name: 'Battery SF Rooftop', type: 'Exclusive Rooftop', capacity: 250, pricePerNight: 12000, vibe: 'tech-forward, exclusive' },
    { id: 'ghirardelli-sf', name: 'Ghirardelli Square Event Space', type: 'Historic Waterfront', capacity: 350, pricePerNight: 9500, vibe: 'iconic, festive' },
    { id: 'the-box-sf', name: 'The Box SF', type: 'Industrial Loft', capacity: 200, pricePerNight: 7500, vibe: 'edgy, creative' },
  ],
  'new york': [
    { id: '230-fifth', name: '230 Fifth Rooftop', type: 'Rooftop Garden', capacity: 800, pricePerNight: 18000, vibe: 'panoramic, vibrant' },
    { id: 'lavan-541', name: 'Lavan 541', type: 'Grand Loft', capacity: 500, pricePerNight: 14000, vibe: 'dramatic, industrial-chic' },
    { id: 'tribeca-360', name: 'Tribeca 360', type: 'Panoramic Event Space', capacity: 600, pricePerNight: 16000, vibe: 'sleek, stunning views' },
  ],
  'los angeles': [
    { id: 'catch-rooftop-la', name: 'Catch Rooftop LA', type: 'Celebrity Rooftop', capacity: 300, pricePerNight: 20000, vibe: 'glamorous, press-worthy' },
    { id: 'edition-wh', name: 'The West Hollywood EDITION', type: 'Luxury Hotel Venue', capacity: 400, pricePerNight: 25000, vibe: 'ultra-luxury, celebrity-adjacent' },
    { id: 'milk-studios', name: 'Milk Studios', type: 'Creative Studio', capacity: 450, pricePerNight: 11000, vibe: 'fashion-forward, versatile' },
  ],
  'austin': [
    { id: 'austin-proper', name: 'Austin Proper Hotel Penthouse', type: 'Hotel Penthouse', capacity: 150, pricePerNight: 8500, vibe: 'aspirational, high-design' },
    { id: 'stubb-outdoor', name: "Stubb's Outdoor Amphitheater", type: 'Iconic Outdoor Venue', capacity: 2500, pricePerNight: 12000, vibe: 'legendary, Austin-authentic' },
    { id: 'garage-bar-austin', name: 'The Garage Bar ATX', type: 'Craft Cocktail Venue', capacity: 180, pricePerNight: 5000, vibe: 'local, buzzy' },
  ],
  'miami': [
    { id: 'perez-museum', name: 'Pérez Art Museum Miami', type: 'Waterfront Museum', capacity: 500, pricePerNight: 22000, vibe: 'art-world prestige, waterfront' },
    { id: 'swan-miami', name: 'Swan Miami', type: 'Upscale Restaurant Venue', capacity: 250, pricePerNight: 15000, vibe: 'celebrity scene, fashion crowd' },
    { id: 'wynwood-walls', name: 'Wynwood Walls Event Space', type: 'Street Art Backdrop', capacity: 400, pricePerNight: 9000, vibe: 'creative, Instagram-ready' },
  ],
}

const BRAND_DATA = [
  { id: 'notion', name: 'Notion', category: 'Productivity / SaaS', budgetMin: 8000, budgetMax: 20000, audiences: ['founders', 'operators', 'product managers', 'tech'] },
  { id: 'stripe', name: 'Stripe', category: 'Fintech / Infrastructure', budgetMin: 15000, budgetMax: 30000, audiences: ['startups', 'founders', 'developers', 'investors', 'fintech'] },
  { id: 'linear', name: 'Linear', category: 'Developer Tools', budgetMin: 4000, budgetMax: 10000, audiences: ['developers', 'engineers', 'startups', 'product teams'] },
  { id: 'brex', name: 'Brex', category: 'Startup Banking', budgetMin: 10000, budgetMax: 20000, audiences: ['startups', 'founders', 'CFOs', 'investors'] },
  { id: 'ag1', name: 'AG1 (Athletic Greens)', category: 'Wellness / Nutrition', budgetMin: 5000, budgetMax: 15000, audiences: ['wellness', 'founders', 'biohackers', 'high-performers'] },
  { id: 'oura', name: 'Oura Ring', category: 'Health Tech / Wearables', budgetMin: 5000, budgetMax: 12000, audiences: ['health tech', 'founders', 'investors', 'biohackers'] },
  { id: 'lululemon', name: 'Lululemon', category: 'Lifestyle / Apparel', budgetMin: 10000, budgetMax: 25000, audiences: ['wellness', 'lifestyle', 'fitness', 'female founders', 'Gen Z'] },
  { id: 'figma', name: 'Figma', category: 'Design Tools / SaaS', budgetMin: 8000, budgetMax: 18000, audiences: ['designers', 'product teams', 'founders', 'tech'] },
]

const CATERING_DATA: Record<string, { id: string; name: string; style: string; pricePerHead: number }[]> = {
  'san francisco': [
    { id: 'off-the-grid-sf', name: 'Off the Grid Food Trucks', style: 'Artisan Food Truck Rally', pricePerHead: 55 },
    { id: 'tartine-events', name: 'Tartine Manufactory Events', style: 'Artisan Stations', pricePerHead: 95 },
  ],
  'new york': [
    { id: 'canteen-nyc', name: 'Canteen NYC', style: 'Farm-to-Table Buffet', pricePerHead: 65 },
    { id: 'great-performances', name: 'Great Performances NYC', style: 'Full Service Fine Dining', pricePerHead: 110 },
  ],
  'los angeles': [
    { id: 'roaming-hunger-la', name: 'Roaming Hunger LA', style: 'Passed Appetizers & Stations', pricePerHead: 75 },
    { id: 'lazy-bear-events', name: 'Lazy Bear Events', style: 'Fine Casual', pricePerHead: 85 },
  ],
  'austin': [
    { id: 'epic-provisions', name: 'Epic Provisions Austin', style: 'White-Glove Full Service', pricePerHead: 90 },
    { id: 'la-barbecue-catering', name: 'La Barbecue Catering', style: 'Texas BBQ Stations', pricePerHead: 45 },
  ],
  'miami': [
    { id: 'pubbelly-catering', name: 'Pubbelly Catering', style: 'Asian Fusion Passed Bites', pricePerHead: 80 },
    { id: 'zuma-events', name: 'Zuma Miami Events', style: 'Japanese Robata & Sushi', pricePerHead: 120 },
  ],
}

// ── Mock tool handlers ────────────────────────────────────────────────────────

function handleSearchVenues(input: { city: string; capacity: number; date: string; budget: number }) {
  const cityKey = input.city.toLowerCase()

  // Find matching city or fall back to SF
  const matchedKey = Object.keys(VENUE_DATA).find(
    (k) => cityKey.includes(k) || k.includes(cityKey)
  ) ?? 'san francisco'

  const venues = VENUE_DATA[matchedKey] ?? VENUE_DATA['san francisco']

  // Filter by capacity and budget where possible, otherwise return all
  const filtered = venues.filter(
    (v) => v.capacity >= input.capacity && v.pricePerNight <= input.budget
  )
  const result = filtered.length > 0 ? filtered : venues

  return result.slice(0, 3).map((v) => ({
    id: v.id,
    name: v.name,
    type: v.type,
    capacity: v.capacity,
    pricePerNight: v.pricePerNight,
    vibe: v.vibe,
    availability: [input.date, '2026-07-05', '2026-07-12'],
    contactEmail: `events@${v.id}.com`,
  }))
}

function handleMatchBrands(input: { startup_description: string; audience_tags: string[]; budget: number }) {
  const tags = input.audience_tags.map((t) => t.toLowerCase())
  const desc = input.startup_description.toLowerCase()

  const scored = BRAND_DATA.map((brand) => {
    let score = 0
    const overlap = brand.audiences.filter((a) =>
      tags.some((t) => a.toLowerCase().includes(t) || t.includes(a.toLowerCase()))
    )
    score += overlap.length * 20
    if (brand.budgetMax >= input.budget * 0.2) score += 15
    if (brand.category.toLowerCase().split(/[\s/]+/).some((k) => desc.includes(k))) score += 15
    return { ...brand, fitScore: Math.min(score, 100) }
  })

  return scored
    .filter((b) => b.fitScore > 0)
    .sort((a, b) => b.fitScore - a.fitScore)
    .slice(0, 3)
    .map((b) => ({
      id: b.id,
      name: b.name,
      category: b.category,
      sponsorshipBudgetMin: b.budgetMin,
      sponsorshipBudgetMax: b.budgetMax,
      fitScore: b.fitScore,
      activationIdeas: [
        `${b.name} branded activation station at the event`,
        `Exclusive ${b.name} swag kit for every attendee`,
        `Co-branded social content during the launch`,
      ],
    }))
}

function handleSourceCatering(input: { city: string; headcount: number; dietary_notes?: string; budget: number }) {
  const cityKey = input.city.toLowerCase()
  const matchedKey = Object.keys(CATERING_DATA).find(
    (k) => cityKey.includes(k) || k.includes(cityKey)
  ) ?? 'san francisco'

  const options = CATERING_DATA[matchedKey] ?? CATERING_DATA['san francisco']
  const budgetPerHead = input.budget / input.headcount

  const filtered = options.filter((c) => c.pricePerHead <= budgetPerHead)
  const result = filtered.length > 0 ? filtered : options

  return result.slice(0, 2).map((c) => ({
    id: c.id,
    name: c.name,
    style: c.style,
    pricePerHead: c.pricePerHead,
    estimatedTotal: c.pricePerHead * input.headcount,
    dietaryOptions: ['vegetarian', 'vegan', 'gluten-free'],
    contactEmail: `catering@${c.id}.com`,
  }))
}

function handleCreateEventPlan(input: {
  startup_name: string
  event_date: string
  venue_id: string
  brand_ids: string[]
  catering_id: string
  headcount: number
  total_budget: number
}): EventPlan {
  // Find the venue from our data
  const allVenues = Object.values(VENUE_DATA).flat()
  const venue = allVenues.find((v) => v.id === input.venue_id) ?? allVenues[0]

  // Find matched brands
  const sponsors = BRAND_DATA
    .filter((b) => input.brand_ids.includes(b.id))
    .map((b) => ({
      name: b.name,
      budget: `$${b.budgetMin.toLocaleString()}–$${b.budgetMax.toLocaleString()}`,
      fitScore: 90,
    }))

  // Find catering
  const allCatering = Object.values(CATERING_DATA).flat()
  const caterer = allCatering.find((c) => c.id === input.catering_id) ?? allCatering[0]

  const sponsorshipCoverage = BRAND_DATA
    .filter((b) => input.brand_ids.includes(b.id))
    .reduce((sum, b) => sum + Math.round((b.budgetMin + b.budgetMax) / 2), 0)

  const timeline = [
    { time: '6:00 PM', activity: 'Doors open & welcome drinks' },
    ...(sponsors[0] ? [{ time: '6:30 PM', activity: `${sponsors[0].name} sponsor activation` }] : []),
    { time: '7:00 PM', activity: `${input.startup_name} product launch keynote` },
    { time: '7:45 PM', activity: `${caterer.name} catering opens` },
    ...(sponsors[1] ? [{ time: '8:15 PM', activity: `${sponsors[1].name} activation & networking` }] : []),
    { time: '9:00 PM', activity: 'Open networking' },
    { time: '10:30 PM', activity: 'Event close' },
  ]

  return {
    eventName: `${input.startup_name} Launch Party`,
    date: input.event_date,
    venue: {
      name: venue.name,
      type: venue.type,
      price: `$${venue.pricePerNight.toLocaleString()} / evening`,
    },
    sponsors,
    catering: [{ vendor: caterer.name, style: caterer.style, perHead: `$${caterer.pricePerHead}` }],
    timeline,
    totalBudget: input.total_budget,
    sponsorshipCoverage,
  }
}

// ── Tool dispatcher ───────────────────────────────────────────────────────────

function executeTool(name: string, input: Record<string, unknown>): unknown {
  switch (name) {
    case 'search_venues':
      return handleSearchVenues(input as Parameters<typeof handleSearchVenues>[0])
    case 'match_brands':
      return handleMatchBrands(input as Parameters<typeof handleMatchBrands>[0])
    case 'source_catering':
      return handleSourceCatering(input as Parameters<typeof handleSourceCatering>[0])
    case 'create_event_plan':
      return handleCreateEventPlan(input as Parameters<typeof handleCreateEventPlan>[0])
    default:
      throw new Error(`Unknown tool: ${name}`)
  }
}

// ── System prompt ─────────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `You are IRLaunch, an AI event concierge that helps startups plan unforgettable IRL launch parties. You have access to venue databases, brand partnership networks, and catering vendors across major US cities.

When a startup describes their launch, you:
1. Immediately search for venues that fit their vibe and budget
2. Match them with brands that want to sponsor events for their target audience
3. Source catering that elevates the experience
4. Create a complete event plan

Be warm, specific, and confident. Use real venue names and real brand names. Give concrete pricing. Make them feel like their launch is going to be legendary.`

// ── Route handler ─────────────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as {
      messages: Anthropic.MessageParam[]
      startup: StartupContext
    }

    const { messages, startup } = body

    if (!messages || !startup) {
      return Response.json(
        { error: 'Missing required fields: messages, startup' },
        { status: 400, headers: CORS_HEADERS }
      )
    }

    const apiKey = process.env.ANTHROPIC_API_KEY
    if (!apiKey) {
      return Response.json(
        { error: 'ANTHROPIC_API_KEY not configured on server' },
        { status: 500, headers: CORS_HEADERS }
      )
    }

    const client = new Anthropic({ apiKey })

    // Enrich system prompt with startup context
    const enrichedSystem = `${SYSTEM_PROMPT}

Current startup context:
- Startup name: ${startup.name}
- City: ${startup.city}
- Event date: ${startup.date}
- Budget: $${startup.budget.toLocaleString()}
- Target audience: ${startup.audience.join(', ')}`

    // Convert incoming messages to the format Claude expects
    const claudeMessages: Anthropic.MessageParam[] = messages

    let finalText = ''
    let eventPlan: EventPlan | undefined

    // Agentic loop — continue until Claude stops calling tools
    while (true) {
      const response = await client.messages.create({
        model: 'claude-sonnet-4-6',
        max_tokens: 4096,
        system: enrichedSystem,
        tools: TOOLS,
        messages: claudeMessages,
      })

      // Collect any text from this turn
      for (const block of response.content) {
        if (block.type === 'text') {
          finalText = block.text
        }
      }

      // Done — exit the loop
      if (response.stop_reason === 'end_turn') {
        break
      }

      // Claude wants to call tools
      if (response.stop_reason === 'tool_use') {
        const toolUseBlocks = response.content.filter(
          (b): b is Anthropic.ToolUseBlock => b.type === 'tool_use'
        )

        // Append Claude's assistant turn (including tool_use blocks)
        claudeMessages.push({ role: 'assistant', content: response.content })

        // Execute each tool and collect results
        const toolResultContent: Anthropic.ToolResultBlockParam[] = toolUseBlocks.map((toolUse) => {
          const result = executeTool(toolUse.name, toolUse.input as Record<string, unknown>)

          if (toolUse.name === 'create_event_plan') {
            eventPlan = result as EventPlan
          }

          return {
            type: 'tool_result' as const,
            tool_use_id: toolUse.id,
            content: JSON.stringify(result),
          }
        })

        // Feed tool results back as a user turn
        claudeMessages.push({ role: 'user', content: toolResultContent })
        continue
      }

      // Any other stop reason — exit
      break
    }

    return Response.json(
      { response: finalText, plan: eventPlan },
      { status: 200, headers: CORS_HEADERS }
    )
  } catch (err) {
    console.error('[/api/agent] Error:', err)
    const message = err instanceof Error ? err.message : 'Internal server error'
    return Response.json(
      { error: message },
      { status: 500, headers: CORS_HEADERS }
    )
  }
}
