# Bitly9 — AI Candidate Screening for inVision U

<div align="center">

**Built for Decentrathon 5.0 · inDrive / inVision U Hackathon**

AI-powered intelligent candidate selection support system

</div>

---

## Problem

inVision U is an innovative university with 100% scholarships funded by inDrive. The admissions committee manually evaluates hundreds of applications, essays, and video presentations. This creates three key problems:

- **Talented applicants who can not "sell themselves" are lost** — the current process sees the application, not the person
- **Generative AI blurs the authentic voice** — traditional essay formats are an increasingly unreliable assessment tool
- **Scale reduces quality** — as applicants grow, manual screening quality inevitably declines

## Solution

Bitly9 is an AI-powered screening intelligence platform that:

1. **Analyzes** candidate essays and CVs using LLM-based semantic analysis
2. **Scores** candidates across 5 dimensions: Leadership, Motivation, Authenticity, Communication, Skills
3. **Detects** likely AI-generated content in essay submissions
4. **Ranks** candidates and provides explainable AI recommendations
5. **Empowers** the committee with augmented data — never replaces human judgment

## Features

| Feature | Description |
|---|---|
| **AI Essay Analysis** | Deep linguistic evaluation of motivation essays for leadership potential, authenticity, and more |
| **CV Scoring** | Resume evaluation with growth trajectory assessment |
| **AI Detection** | Authenticity score estimating likelihood of AI-generated content |
| **Dashboard** | Unified view of all active applications with score cards |
| **Committee Review** | Admin panel for screening oversight with AI-assisted scoring |
| **Explainable AI** | Every score comes with strengths, weaknesses, and an AI summary |

## Technology Stack

- **Frontend:** Next.js 16 (App Router) + React 19
- **Styling:** Tailwind CSS v4 with custom design tokens
- **Font:** Inter (Google Fonts) + Material Symbols Icons
- **AI Engine:** OpenRouter free-tier API (`google/gemma-3-4b-it:free`)
- **Language:** TypeScript
- **Deployment:** Vercel-compatible

## How to Run

### Prerequisites

- Node.js 20+
- A free OpenRouter API key from https://openrouter.ai/keys

### Installation

```bash
cd bitly9-app
npm install
```

### Environment Setup

Copy `.env.example` to `.env` and add your OpenRouter API key:

```env
OPENROUTER_API_KEY=sk-or-v1-...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Development

```bash
npm run dev
```

Open http://localhost:3000 to view the app.

### Build for Production

```bash
npm run build
npm start
```

## Pages

| Page | Route | Description |
|---|---|---|
| Landing | `/` | Hero, features, workflow, CTA |
| Login | `/login` | Auth with role selector (Candidate/Committee) |
| Register | `/register` | 3-step onboarding wizard |
| Dashboard | `/dashboard` | Candidate overview with score cards |
| Analyze | `/analyze` | **Core feature** — submit essay/CV, get AI scores |
| Admin | `/admin` | Committee review panel |

## AI Analysis

### Evaluation Dimensions

| Dimension | Weight | What It Measures |
|---|---|---|
| Leadership Potential | 25% | Initiative, delegation, ability to inspire |
| Motivation | 25% | Clarity of goals, passion, drive to grow |
| Authenticity | 20% | Personal voice, originality, AI detection |
| Communication | 15% | Clarity, coherence, effective expression |
| Skills & Experience | 15% | Relevant skills, achievements, competencies |

### API Endpoint

```http
POST /api/analyze
Content-Type: application/json

{
  "text": "Candidate essay or CV content...",
  "type": "essay"
}
```

Returns structured JSON with scores (0-100) for each dimension, an overall score, AI summary, strengths, weaknesses, and AI-content likelihood.

### AI Detection

The authenticity score evaluates essays for signs of AI-generated content:

- **< 30%** — Likely human-written
- **30-60%** — Some patterns may suggest AI assistance
- **> 60%** — Significant indicators of AI-generated content

This is a **support signal only** — the committee always makes the final decision.

## Compliance with Hackathon Constraints

| Constraint | How We Comply |
|---|---|
| **Human in the loop** | AI provides scores only; committee makes all decisions |
| **Explainable AI** | Every score includes text explanations and reasoning |
| **No demographic proxies** | Scoring is purely text-based, no PII used |
| **Privacy** | No data stored — analysis is ephemeral session-only |
| **No social scraping** | Only analyzes submitted text, no external data |

## Limitations & Future Work

- **Current:** Stateless session — no database, mock auth only
- **Current:** Single LLM model — could ensemble multiple models
- **Future:** Add video interview transcript analysis
- **Future:** Build engagement tracking & lead scoring for proactive talent search
- **Future:** Add multilingual support (Kazakh, Russian)

## Submission

- **Team:** Bitly9
- **Track:** AI inDrive — inVision U
- **Hackathon:** Decentrathon 5.0
- **Full architecture:** See [ARCHITECTURE.md](./ARCHITECTURE.md)
