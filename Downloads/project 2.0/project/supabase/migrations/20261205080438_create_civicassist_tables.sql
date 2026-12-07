/*
# Create CivicAssist tables: government_services and feedback

1. New Tables
- `government_services`: sample government service directory entries
  - `id` (uuid, primary key)
  - `slug` (text, unique, not null) — stable identifier for URLs
  - `title` (text, not null) — service name
  - `category` (text, not null) — topic such as education, healthcare, housing, jobs, documents
  - `summary` (text, not null) — plain-language description
  - `who_it_helps` (text[] , not null) — groups the service may help
  - `steps` (text[], not null) — basic steps to use the service
  - `required_documents` (text[]) — documents often needed, nullable when unknown
  - `official_url` (text) — link to the official government source
  - `agency` (text) — issuing agency or office name
  - `verified` (boolean, default false) — false marks SAMPLE / unverified content
  - `created_at`, `updated_at` (timestamps)

- `feedback`: user reports of incorrect answers and general feedback
  - `id` (uuid, primary key)
  - `type` (text, not null, check in ['incorrect_answer','general'])
  - `message` (text, not null) — the feedback text
  - `related_question` (text, nullable) — the chat question the feedback is about
  - `related_answer` (text, nullable) — the assistant answer being reported
  - `page` (text, nullable) — where in the app it was submitted
  - `created_at` (timestamp)

2. Security
- Enable RLS on both tables.
- This app has no sign-in: policies target `anon, authenticated`.
- `government_services`: public read-only (SELECT USING (true)); only INSERT policy none — no write policies, so public cannot modify the directory.
- `feedback`: anyone may INSERT (feedback form), nobody may read/update/delete via the public API (no SELECT policy) so submitted feedback stays private.

3. Grants
- Grant SELECT on `government_services` to anon + authenticated.
- Grant INSERT (type, message, related_question, related_answer, page) on `feedback` to anon + authenticated — column-restricted so users cannot control other columns.

4. Notes
- Seed data is inserted by a separate seed migration so this schema migration stays idempotent and rebuild-safe.
*/

CREATE TABLE IF NOT EXISTS government_services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  category text NOT NULL,
  summary text NOT NULL,
  who_it_helps text[] NOT NULL DEFAULT '{}',
  steps text[] NOT NULL DEFAULT '{}',
  required_documents text[],
  official_url text,
  agency text,
  verified boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL CHECK (type IN ('incorrect_answer', 'general')),
  message text NOT NULL,
  related_question text,
  related_answer text,
  page text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE government_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON government_services TO anon, authenticated;
GRANT INSERT (type, message, related_question, related_answer, page) ON feedback TO anon, authenticated;

DROP POLICY IF EXISTS "Public can read services" ON government_services;
CREATE POLICY "Public can read services"
ON government_services FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Anyone can submit feedback" ON feedback;
CREATE POLICY "Anyone can submit feedback"
ON feedback FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_government_services_category ON government_services (category);