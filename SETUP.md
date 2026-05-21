# IRLaunch Backend — Setup Guide

## 1. Environment Variables

Create a `.env.local` file in `/irlaunch/`:

```
ANTHROPIC_API_KEY=your-key-here
NEXT_PUBLIC_SUPABASE_URL=your-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-key
```

Get your Anthropic API key at: https://console.anthropic.com/settings/keys

## 2. Run the Next.js backend

```bash
cd /irlaunch
bun run dev
```

This starts the backend on **http://localhost:3000**. The AI agent is available at `POST /api/agent`.

## 3. Run the mobile app

```bash
cd /irlaunch-mobile
bun run start
```

Scan the QR code with the Expo Go app on your phone, or press `i` for iOS simulator / `a` for Android emulator.

## 4. How it works

- The demo conversation loads on screen start (hardcoded, no API needed).
- When the user **types and sends a new message**, the app calls `POST http://localhost:3000/api/agent` with the message history and startup context.
- If the backend is unreachable (e.g. ANTHROPIC_API_KEY not set, or Next.js not running), the chat falls back to demo mode automatically and shows a red dot in the header.

## 5. Agent API reference

**Endpoint:** `POST http://localhost:3000/api/agent`

**Request body:**
```json
{
  "messages": [
    { "role": "user", "content": "Help me plan my launch party" }
  ],
  "startup": {
    "name": "Your Startup",
    "city": "San Francisco",
    "date": "Jun 14",
    "budget": 8000,
    "audience": ["founders", "investors"]
  }
}
```

**Response:**
```json
{
  "response": "Here's what I found for your SF launch...",
  "plan": { ... }
}
```
