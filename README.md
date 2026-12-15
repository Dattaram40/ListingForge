# ListingForge — AI Catalogue Studio

**Project #42 from the 46 Agentic AI Final-Semester Projects catalogue.** ListingForge helps small and D2C sellers turn product photos and rough notes into accurate, marketplace-ready catalogue listings, identify catalogue errors, and prioritise listing-quality improvements.

## What is included

- Modern responsive seller dashboard with catalogue health, quality metrics, product table, issue centre, performance view, and agent directory.
- Listing creation workflow with image upload (JPG/PNG/WEBP, max 2.8 MB), seller notes, and marketplace selection.
- Seven cooperating roles: **Supervisor**, Product Understanding, Attribute Enrichment, SEO & Conversion, Marketplace Compliance, Catalogue Quality & Performance, and Verifier.
- Editable listing draft, compliance notes, quality score, improvement suggestions, agent run log, and JSON export.
- Human-in-the-loop approval. Nothing is published automatically.
- Deterministic demo mode works without API credentials. Configure OpenAI for live AI text generation.
- Health endpoint: `/api/health`.

## Tech stack

- Next.js App Router + React + TypeScript
- Tailwind CSS + custom responsive UI
- Next.js Route Handler for the agent workflow
- OpenAI Chat Completions API (optional, server-side only)

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. On Windows PowerShell, use `Copy-Item .env.example .env.local` if needed.

### Enable live AI

Set these in `.env.local`:

```env
OPENAI_API_KEY=your_key_here
OPENAI_MODEL=gpt-4.1-mini
```

Restart the dev server. Keep the API key server-side; never prefix it with `NEXT_PUBLIC_` and never commit `.env.local`.

If no key is configured, ListingForge uses deterministic demo mode. The dashboard and workflow remain usable, but generated content is a conservative starter draft rather than a live AI result.

## Deploy to Vercel

1. Push this project to the GitHub repository.
2. Import `Dattaram40/ListingForge` in Vercel and select Next.js.
3. Add `OPENAI_API_KEY` and optionally `OPENAI_MODEL` under Project → Settings → Environment Variables. Add them to Production, Preview, and Development as needed.
4. Deploy. The project works in demo mode even if the key is omitted.

Vercel build command: `npm run build` (default detection is fine).

## API

`POST /api/generate`

```json
{
  "notes": "Handmade ceramic mug, 350 ml, matte sage green glaze",
  "platform": "Amazon",
  "imageName": "mug.jpg"
}
```

The UI can attach a base64 image for the workflow. Do not send oversized files. With a configured vision-capable OpenAI model, the Product Understanding agent receives the uploaded image. Without an API key, the image is attached to the run context but no image recognition is performed; the UI explicitly suggests connecting AI for image analysis.

The endpoint accepts only JPG, PNG, or WEBP base64 data URLs (up to 2.8 MB) and one of the marketplace values shown in the UI. Remote image URLs are not accepted. If one or more live model calls fail, the response identifies the affected agent steps and marks the run as mixed rather than presenting fallback output as fully AI-generated.

`GET /api/health` returns application status and whether an AI key is configured. It does not expose the key.

## Important product boundaries

- Generated output is a draft, not a guarantee of marketplace acceptance.
- Compliance checks are advisory, not official marketplace certification or legal advice.
- Never invent dimensions, materials, certifications, compatibility, ingredients, safety claims, or warranty terms. Verify all facts against the actual product and supplier documents.
- Marketplace publishing, live sales analytics, authentication, persistent database storage, and external marketplace integrations are not included in this starter release. The UI uses representative demo catalogue data.

## Quality checks before submission

```bash
npm run build
```

Manually verify image upload, generation in demo mode, editing, JSON export, approval checkbox, responsive layout, and Vercel deployment. Configure and test the OpenAI integration separately if using live AI.
