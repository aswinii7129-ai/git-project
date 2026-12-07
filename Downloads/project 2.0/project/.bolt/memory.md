# Project memory

## Product intent & audience

- CivicAssist: full-stack web app using AI to help people find and understand government services.
- Audience: general public seeking civic services; must remain accessible to non-experts on any device.
- Core flows: home landing → service search/browse → AI assistant chat → feedback (report incorrect answer / general feedback).
- Explicitly non-authoritative: never invent government rules, guarantee eligibility, or decide for government staff; sample info must always be labeled.
- Bilingual product: entire app (UI, services, chat, feedback) available in English and Tamil per explicit user request.

## Brand personality & voice

- Friendly, trustworthy civic-service tone; plain language in both languages.
- Honest about limits: assistant says when it can't verify and points to official sources (e.g., USA.gov, agencies).
- User strongly dislikes prominent warning/label elements: removed all amber notice boxes, then all "Sample info" badges from the find services page (see decisions). Small sample labels next to source links inside chat answers are the only ones remaining.

## Visual design & UX direction

- Built with Vite + React, Tailwind classes, lucide-react icons; `@/` path alias for modules.
- Responsive across phone/tablet/desktop; keyboard navigation with skip link and visible focus states; accessible contrast and clear labels.
- Loading, empty, and error states throughout, all translated.
- Language switcher with two visible buttons ("English" / "தமிழ்") in header and below on mobile; choice persisted across pages and visits.
- Noto Sans Tamil web font loads automatically when Tamil is selected.
- No warning/alert boxes on any page (removed per user request). No "Sample info" badges on find-services service cards either (removed per user request) — cards now show only category, title, summary, with a cleaner header.
- Components: `ServiceSearch` (category browsing with Tamil categories: கல்வி, சுகாதாரம், வீடு, வேலைவாய்ப்பு, ஆவணங்கள்), `AssistantChat` (Tamil suggested questions + history + source links), `LanguageSelector`, FeedbackPage with translated confirmation state.

## Decisions, constraints & rationale

- Backend: Supabase — services and feedback stored as database tables, fully separated from UI code; verified data can replace samples later by marking rows verified.
- Assistant runs as a deployed server-side edge function; works without an AI key; replies in the user's language (language-matching); redeployed after latest changes.
- All 15 sample services carry Tamil titles, summaries, steps, document lists. Official English program names kept alongside Tamil (e.g., "மத்திய அரசு மாணவர் உதவி (FAFSA)"); official links unchanged.
- Demo mode: with no `OPENAI_API_KEY`, assistant returns clearly labeled sample responses in the language asked; adding the key enables real AI answers with no code changes.
- Assistant answers only from the app's own service data; unverified queries redirect to official sources.
- Language preference persisted in app state (survives navigation and return visits).
- Minimum-data principle: feedback stored privately; chat collects no sensitive personal data.
- Unicode Tamil throughout; no translation of official links.
- Assistant search regex rebuilt without zero-width characters; a targeted lint exception covers intentional character ranges. Build, typecheck, and lint all pass (only a harmless pre-existing fast-refresh warning).
- Sample labeling strategy: user has progressively removed visible sample/notice labeling (notice boxes → badges on find services page). Remaining labels exist only inside chat answer source links.

## Open questions & assumptions

- Assumed US-centric sample data (USA.gov references); target locale/government not confirmed by user — note Tamil is an Indian language, so locale may need revisiting.
- No professional translation pipeline — all Tamil is machine/inferred; with all visible notice boxes and badges removed, no translation-review labeling remains; human review process not defined.
- Actual AI key provisioning still pending — app runs in demo mode until then.
- Verification workflow for promoting sample service rows to "verified" status implied but not user-specified.
- User may next ask to remove remaining sample labels next to chat source links; offered, awaiting response.