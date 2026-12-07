# CivicAssist

CivicAssist is a full-stack demo web app that uses AI to help people find and understand government services. It includes a service directory (searchable by topic), an AI assistant that answers in plain language, and a feedback flow.

> **Important disclaimer:** All service data is **sample data** for the demo. Nothing in this app is official, verified, or current. The assistant never guarantees eligibility or makes decisions on behalf of government staff.

## Features

- **Home** — explains the app, with a prominent ask bar and clickable example questions.
- **Service search** — browse/filter by topic (education, healthcare, housing, jobs, documents), view summary, who it may help, basic steps, required documents, and a link to the official source. Sample/unverified entries are clearly labeled.
- **AI assistant** — chat interface with suggested questions, clear history, and source links. If it cannot verify an answer, it says so and points to an official source. Works in **demo mode** (no AI key needed) with clearly labeled sample responses.
- **Feedback** — report incorrect answers (from any chat message) or send general feedback, with a visible confirmation. Feedback is stored privately (no public read access).
- **Language selector** — English plus several options; when translation is unavailable, the app says so explicitly.
- Loading, empty, and error states throughout; responsive layout for phones, tablets, and desktops; keyboard-accessible navigation with visible focus states and a skip link.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the dev server (Bolt runs this automatically):

   ```bash
   npm run dev
   ```

The Supabase database schema and sample data are applied automatically via migrations. The `assistant` edge function is deployed to Supabase.

## Environment variables

These are pre-configured in the project and hosted environment:

| Variable | Purpose |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project URL (frontend) |
| `VITE_SUPABASE_ANON_KEY` | Supabase public anon key (frontend) |
| `SUPABASE_URL` | Supabase URL (edge function runtime) |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side key used by the assistant edge function to read service data |
| `SUPABASE_DB_URL` | Database connection string |
| `OPENAI_API_KEY` *(optional)* | Set as a Supabase edge function secret to enable real AI answers. **If unset, the app runs in demo mode** with clearly labeled sample responses. |

Never put API keys in frontend code — AI calls run only inside the server-side edge function.

## Architecture

- `src/` — React + Vite + Tailwind frontend (pages and components).
- `src/lib/api.ts` — the single place the frontend talks to the backend (services, assistant, feedback).
- `supabase/functions/assistant/` — serverless assistant endpoint: keyword-matches services, calls OpenAI when a key is configured, and falls back to demo mode otherwise.
- Service data lives in the `government_services` table, kept fully separate from UI code so verified content can be added later (set `verified = true` on a row to switch its badge from "sample" to "verified").
- User feedback goes into the `feedback` table (insert-only for the public, no public read).
