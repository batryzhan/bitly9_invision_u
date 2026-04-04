# Bitly9 — Architecture Documentation

## System Overview

```
┌──────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   Browser    │────▶│   Next.js Server │────▶│  OpenRouter API │
│  (React SPA) │◀────│  (App Router 16) │◀────│ (Gemma 3 4B IT) │
└──────────────┘     └─────────────────┘     ─────────────────┘
                              │
                      Tailwind CSS v4
                      Inter + Material Symbols
```

Bitly9 is a **server-rendered React application** with client-side interactivity. It uses Next.js 16 App Router for routing, server-side rendering, and API routes. The AI engine lives entirely in a single server-side API route that proxies requests to OpenRouter.

## Architecture Layers

### 1. Presentation Layer (Client Components)

All pages use `'use client'` directive for interactivity:

| Page | Path | Purpose |
|---|---|---|
| Landing | `/` | Marketing page — hero, features, workflow, CTA |
| Login | `/login` | Auth page with role selector (Candidate/Committee) |
| Register | `/register` | 3-step multi-page form wizard |
| Dashboard | `/dashboard` | Candidate-facing overview with score cards |
| Analyze | `/analyze` | **Core feature** — text input + score visualization |
| Admin | `/admin` | Committee review panel with ranking table |

**Common UI Patterns:**
- All pages use the same Tailwind design token system (defined in `globals.css`)
- Material Symbols for icons (loaded via `<link>` in `<head>`)
- Inter font family via `next/font/google`
- Gradient accent: `linear-gradient(135deg, #006e2f, #22c55e)`

### 2. API Layer (Server Route)

The only API endpoint is the analysis engine:

```
POST /api/analyze
```

**Request:**
```json
{
  "text": "Candidate essay or CV content...",
  "type": "essay" | "cv"
}
```

**Response:**
```json
{
  "leadership": 92,
  "motivation": 88,
  "authenticity": 76,
  "communication": 95,
  "skills": 80,
  "overall": 87,
  "summary": "AI-generated assessment summary...",
  "aiLikelihood": 15,
  "growthTrajectory": 85,
  "strengths": ["Strong leadership examples", "..."],
  "weaknesses": ["Could improve specifics", "..."]
}
```

**Flow:**
1. Next.js API route receives POST request
2. Validates input (min 20 characters)
3. Selects specialized system prompt (essay vs CV)
4. Calls OpenRouter API with `google/gemma-3-4b-it:free` model
5. Parses JSON response (handles markdown code block wrapping)
6. Returns structured result or fallback on parse failure
7. Error responses include HTTP status codes (400, 500)

### 3. AI Engine

**Model:** `google/gemma-3-4b-it:free` via OpenRouter

**Prompt Engineering:**
The prompts are designed to:
- Force valid JSON output (with regex extraction fallback)
- Evaluate against the 5 core dimensions used in inVision U's assessment
- Include AI-generated content detection for essays
- Provide explainable scores (not just numbers)
- Score on a 0-100 scale for easy UI rendering

**Prompt Strategy:**
- Temperature: `0.3` (low randomness for consistent scoring)
- Max tokens: `1024` (enough for detailed analysis)
- System prompt embedded in user message (single-turn for free tier)

### 4. Styling Architecture

**Tailwind CSS v4** with inline `@theme` configuration in `globals.css`:

```
globals.css
├── @import "tailwindcss";
├── @theme inline { ... }          // 50+ custom design tokens
├── html { ... }                   // global html style
├── body { ... }                   // font smoothing, base colors
├── .material-symbols-outlined { } // icon defaults
├── .gradient-primary { ... }      // signature green gradient
└── * { border-color: ... }       // universal border color
```

**Color System** (Material Design 3 inspired):
- Primary: `#006e2f` (dark green) → `#22c55e` (bright green)
- Surface stack: `surface` through `surface-container-highest`
- Semantic colors: `error`, `tertiary`, `outline`
- All 50+ tokens follow Material 3 naming conventions

**Font Loading Strategy:**
- Inter: loaded via `next/font/google` (self-hosted, zero layout shift)
- Material Symbols: loaded via `<link>` in layout (CDN, fast)
- Both declared as CSS custom properties and used throughout

## Routing Structure

```
/app/
├── layout.tsx           # Root: metadata, fonts, global HTML structure
├── page.tsx             # → / (Landing)
├── globals.css          # Tailwind theme definition
├── login/
│   └── page.tsx         # → /login
├── register/
│   └── page.tsx         # → /register
├── dashboard/
│   └── page.tsx         # → /dashboard
├── admin/
│   └── page.tsx         # → /admin
├── analyze/
│   └── page.tsx         # → /analyze (main feature)
└── api/
    └── analyze/
        └── route.ts     # → POST /api/analyze
```

## Data Flow

### Analysis Flow
```
User submits text in /analyze
         │
         ▼
  Client-side fetch('/api/analyze', POST)
         │
         ▼
  Next.js API Route Handler
         │
         ├── Validates text length ≥ 20
         ├── Selects prompt template (essay/CV)
         │
         ▼
  OpenRouter API (HTTPS POST)
  { model: "google/gemma-3-4b-it:free", messages: [...] }
         │
         ▼
  OpenRouter returns chat completion
         │
         ├── Strips markdown code blocks
         ├── Parses JSON response
         ├── Fallback on parse failure
         │
         ▼
  Returns structured JSON to client
         │
         ▼
  React renders score bars, summary, strengths/weaknesses
```

## Design Decisions

### Why Next.js App Router?
- SSR for fast initial load (important for hackathon demo)
- Built-in API routes (no separate backend needed)
- File-based routing (each page is self-contained)

### Why OpenRouter Free Tier?
- Zero infrastructure cost for prototyping
- No credit card required
- `gemma-3-4b-it:free` is capable enough for text evaluation
- Fallback logic handles rate limits gracefully

### Why Client Components for All Pages?
- Multi-step forms need React state
- Real-time score visualization requires re-rendering
- Simpler architecture for a hackathon prototype
- Trade-off: slightly larger bundle, acceptable for demo

### Why No Database?
- Hackathon time constraints (7 days)
- Analysis is stateless — the value is in the real-time scoring
- Could add Supabase/Firebase in a future iteration
- Keeps deployment simple: just a frontend

### Why Material Symbols + Inter?
- Inter: modern, clean, excellent readability for data-heavy UI
- Material Symbols: consistent icon language, zero custom SVG maintenance
- Matches the design files provided (landing.html, dashboard.html, etc.)

## Security Considerations

| Concern | Mitigation |
|---|---|
| API key exposure | Server-side only in `/api/analyze/route.ts` |
| Rate limiting | Handled by OpenRouter (free tier limits) |
| Input sanitization | OpenRouter model is the boundary; text passed as-is to LLM |
| XSS | React auto-escapes all rendered content |
| PII handling | No storage — analysis is session-only |

## Deployment

### Vercel
1. Push repository to GitHub
2. Import project in Vercel
3. Set environment variable `OPENROUTER_API_KEY`
4. Deploy automatically

### Alternative (Self-Hosted)
```bash
npm run build
npm start
```
Requires Node.js 20+ with PM2 or systemd for process management.

## Extensibility

### Adding More Analysis Dimensions
Edit the prompt in `src/app/api/analyze/route.ts` to include new criteria, then add the dimension to `src/app/analyze/page.tsx` ScoreBar components.

### Adding Database
1. Add `@vercel/postgres` or `@supabase/supabase-js`
2. Create `/api/applications/route.ts` for CRUD operations
3. Replace mock data in dashboard/admin pages with real database queries

### Adding Authentication
1. Add `next-auth` package
2. Create `/api/auth/[...nextauth]/route.ts`
3. Protect `/dashboard`, `/admin`, `/analyze` with middleware
4. Replace mock login flow with real auth session

### Adding Multiple LLM Models
1. Add a `model` field to the API request body
2. Let user select model in the analyze page UI
3. Compare results from different models side-by-side
