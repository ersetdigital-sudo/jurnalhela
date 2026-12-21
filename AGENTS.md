# AGENTS.md — Jurnal Hela landing page

Handoff notes for any coding agent (Claude Code, Codex, Cursor, etc.) picking up this project.
The owner writes casual Indonesian; reply to them in Indonesian. UI copy is Indonesian, keep it that way.

## What this is

A one-page landing site for **Jurnal Hela**, a free 39-page fillable PDF mood journal for Indonesian women
(brand "Hela", social handle `@jurnalhela`, traffic comes from the link in bio on TikTok/Instagram/YouTube).

It is a **demand test**. Two calls to action, each counted separately:

1. **Free PDF** (`jenis = "pdf"`): visitor enters email → gets a signed, 30-day download link (`/api/unduh?t=...`).
   The consent checkbox (OK to email PDF, tips and news) is required; the name field is required too.
2. **Waitlist for the paid app version** (`jenis = "waitlist"`): email + required consent checkbox.
   The app is only planned; the owner builds it only if the waitlist reaches about **100 signups in a month**.
   No price is shown anywhere on purpose (price not decided). Do not add one.

## Status

- Done: design (owner approved desktop and mobile on 2026-12-20), Next.js build passes, form logic, Supabase SQL, privacy page.
- Left: **deployment only** (Supabase project → GitHub repo → Vercel → custom domain). Nothing is deployed yet.
- The domain is a `.my.id` the owner bought; the exact name is not confirmed (probably `jurnalhela.my.id`). Ask them.

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4 (`@tailwindcss/postcss`, tokens in `app/globals.css` `@theme`).
- One tiny backend route, `app/api/daftar/route.ts`: the form posts there, it inserts into Supabase (anon key, RLS allows INSERT only)
  and, only for a NEW row, sends the welcome email via Resend (`lib/emailSambutan.ts`). Also `app/api/unduh/route.ts` serves the PDF from the private bucket for valid tokens (`lib/unduh.ts`, HMAC with `UNDUH_SECRET`).
  Server-only env vars (never `NEXT_PUBLIC_`): `RESEND_API_KEY`, `UNDUH_SECRET`, `SUPABASE_SERVICE_KEY` (sb_secret_...). Resend key (server-only, never `NEXT_PUBLIC_`)
  and optionally `EMAIL_DARI`. Sending domain `mail.jurnalhela.my.id` is verified in Resend; DNS lives in Cloudflare.
  Because of this route the static export (`npm run export`) no longer works; deploy on Vercel.
- Font: Montserrat variable woff2, loaded with `next/font/local` (`app/fonts/`, OFL licence included).
- `images.unoptimized = true` and plain `<img>` tags, so the site also works as a static export.

## Structure

```
app/
  layout.tsx        metadata, font, <html lang="id">
  page.tsx          the whole landing page: nav, hero + PDF form, word marquee, "why name feelings" + mood picker,
                    PDF pages (swipe on mobile, grid on sm+), app/waitlist section, FAQ, footer
  privasi/page.tsx  privacy page (what is stored, why, how to ask for deletion)
  globals.css       Tailwind import + brand colours (krem, tinta, rose, blush, mauve, plum, malam, 6 mood colours)
components/
  FormEmail.tsx     client form used twice (jenis "pdf" and "waitlist"); honeypot field "situs" + 2.5 s minimum time
  PilihWarna.tsx    client mood-colour picker demo
  MockupHP.tsx      static phone illustration of the planned app (labelled as an illustration on the page)
lib/
  daftar.ts         simpanEmail(), ambilSumber() (?src / utm_source), modePratinjau flag
  warna.ts          the 6 mood colours and words, same as the PDF legend
public/             logo PNGs (720x285, keep aspect ratio: always set only height + w-auto), PDF page previews (640x908), icons. The PDF is NOT in the repo (repo is public): it lives in the private Supabase Storage bucket `pdf`; local master copy is the git-ignored `Jurnal-Hela.pdf` in the project root
supabase/setup.sql  table + RLS + count queries
```

## Environment variables

See `.env.example`. All are public (`NEXT_PUBLIC_`). With the Supabase pair empty the forms run in **preview mode**
(no network call, success screen shows "Mode pratinjau").

| Var | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Project URL, `https://xxxx.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_KEY` | Supabase **anon public** or **publishable** key. Never the service_role / secret key. |
| `NEXT_PUBLIC_KONTAK_EMAIL` | Optional contact email shown on /privasi for deletion requests |
| `NEXT_PUBLIC_SITE_URL` | Final URL, e.g. `https://jurnalhela.my.id` (used as metadataBase for OG images) |

No secrets are in this repo. Keep it that way: `.env*.local` is git-ignored.

## Data model (supabase/setup.sql)

Table `public.pendaftar`: `email`, `jenis` ('pdf' | 'waitlist'), `sumber` (platform tag, default 'langsung'),
`setuju_email` (bool), `dibuat` (timestamptz). Unique on `(email, jenis)`.
RLS: role `anon` may only INSERT those four columns; no SELECT/UPDATE/DELETE.
The client sends `Prefer: return=minimal` with only the `apikey` header and treats HTTP **409** (duplicate) as success.
The SQL was tested on Postgres 16: anon insert works, select is denied, duplicates and bad emails are rejected.

Counting signups: the commented queries at the bottom of `setup.sql` (per `jenis` and `sumber`, waitlist in the last 30 days).

## Source tracking

Bio links carry `?src=tiktok`, `?src=ig`, `?src=yt` (or `utm_source`). `ambilSumber()` lowercases, strips to `[a-z0-9_-]`,
max 40 chars, keeps it in sessionStorage for the visit, and saves it in `sumber`.

## Commands

```bash
npm install
cp .env.example .env.local   # fill in after Supabase exists; can stay empty for local dev
npm run dev                  # http://localhost:3000
npm run build                # production build (must pass before deploy)
npm run export               # optional static export to out/ (STATIC_EXPORT=1)
```

## Deploy order

Each step uses the owner's own accounts. **Ask the owner before any step that creates an account or project,
changes DNS, pushes a repo, or deploys.** Let them sign in themselves; never ask for passwords.

1. **Supabase**: new project (region Singapore) → SQL Editor → run `supabase/setup.sql` →
   copy Project URL (Project Settings > Data API) and anon/publishable key (Project Settings > API Keys).
2. **GitHub**: create a private repo, push this folder (no `node_modules`, `.next`, `out`, `.env.local`).
3. **Vercel**: Add New Project → import the repo → framework Next.js (defaults) → add the env vars above → Deploy.
   Smoke test on the `*.vercel.app` URL: submit both forms with a test email, confirm two rows appear in
   Supabase Table Editor > `pendaftar` with the right `jenis` and `sumber`, then delete the test rows.
4. **Domain**: Vercel > Project > Settings > Domains → add the `.my.id` domain → set the DNS records Vercel shows
   at the owner's domain registrar panel. Then set `NEXT_PUBLIC_SITE_URL` and redeploy.
5. Give the owner the final bio links with `?src=` per platform.

Netlify or any static host also works: `npm run export` and upload `out/`.

## Conventions and limits

- Copy is casual Indonesian ("kamu", "nggak", "gapapa"). No emoji in the UI. No price. No testimonials or invented numbers.
- The fact on the page (labelling emotions calms the amygdala) is cited to Lieberman et al., 2007, Psychological Science. Keep the citation if the copy changes.
- The FAQ says the journal is not a replacement for a psychologist. Keep that.
- Mobile first: the page was tuned for 360–430 px widths. Re-check phones after layout changes.
- Images: give every `<img>` its real `width`/`height` attributes and size it with one dimension plus `h-auto`/`w-auto`
  (an earlier version stretched the logo by missing this).
