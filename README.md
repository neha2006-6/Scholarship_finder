# Scholarship & Scheme Finder

"No student misses an opportunity they were entitled to."

A tool where a student answers a few questions (income, category, state, education
level, course type, gender, disability) and gets back a filtered list of real
scholarships/government schemes they qualify for — with deadlines, amounts, and
direct application links.

This is a v1 MVP: **no backend, no login, no database required.** Matching happens
entirely in the browser against a curated JSON dataset. This means it costs
**$0** to run and deploy.

## Project structure

```
scholar-finder/
├── src/
│   ├── data/schemes.json        ← the scholarship database (edit this to add schemes)
│   ├── utils/matchSchemes.js    ← the matching engine
│   ├── components/
│   │   ├── EligibilityForm.jsx  ← the input form
│   │   └── ResultCard.jsx       ← each matched scheme, shown as a certificate/ticket card
│   ├── App.jsx
│   └── index.css                ← design tokens + all styling
├── index.html
├── package.json
└── vite.config.js
```

## Run it locally

You need [Node.js](https://nodejs.org) installed (v18+ recommended).

```bash
cd scholar-finder
npm install
npm run dev
```

Then open the URL it prints (usually `http://localhost:5173`).

## ⚠️ Important: verify the scheme data before real use

The 14 schemes in `src/data/schemes.json` are **real, well-known Indian
government/education schemes** (National Scholarship Portal schemes, AICTE
schemes, Karnataka state schemes, etc.), but **exact income limits, amounts,
and deadlines change yearly** and I was not able to verify current 2026 figures
in real time while building this. Every entry has `"verify_before_use": true`
as a flag.

**Before you launch this for real students, go through each scheme and:**
1. Check the official portal (mainly [scholarships.gov.in](https://scholarships.gov.in) for
   central schemes) for the current year's income limit, amount, and deadline
2. Update the corresponding fields in `schemes.json`
3. Remove the `verify_before_use` flag once confirmed (or keep it and show a
   "last verified" date in the UI — recommended for v2)

This verification step is the actual value of the product — a wrong deadline
is worse than no tool at all, so don't skip it.

## Adding more schemes

Open `src/data/schemes.json` and add a new object following the existing shape.
Fields:

- `max_income`: number in rupees, or `null` if there's no income cap
- `categories`: array of `General | OBC | SC | ST | EWS | Minority`, or `["All"]`
- `states`: array of state names, or `["All India"]`
- `education_levels`: array like `["UG", "PG"]`, or `["All"]`
- `course_types`: array like `["Engineering"]`, or `["All"]`
- `gender`: `"All" | "Male" | "Female" | "Other"`
- `disability`: `"any"` (not required) or `"required"`

No code changes needed — the matching engine reads the data generically.

## Deploy for free

**Vercel (recommended, easiest):**
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, import the repo
3. Vercel auto-detects Vite — click Deploy
4. You get a free `your-project.vercel.app` URL

**Netlify (alternative):**
1. Push to GitHub
2. [netlify.com](https://netlify.com) → "Add new site" → import repo
3. Build command: `npm run build`, publish directory: `dist`

Both are genuinely free for this project's scale — no credit card needed.

## Roadmap for v2 (once v1 is live and tested)

- Move `schemes.json` into Supabase (free tier) so you can add/edit schemes
  without redeploying, and so non-technical people can maintain the database
- "Suggest a scheme" public submission form (crowdsource growth)
- Email/WhatsApp deadline reminders
- Multi-language UI (Hindi, Kannada, etc. — genuinely increases who can use this)
- Save/bookmark matched schemes without needing an account (use a shareable URL
  with encoded answers)

## Tech stack

- React 18 + Vite
- No backend, no database (v1) — pure client-side filtering
- Fraunces (display) + IBM Plex Sans (body) + IBM Plex Mono (data/deadlines)
- Deploy target: Vercel or Netlify, both free
