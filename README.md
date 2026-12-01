# AskEase — Indore Hostel & PG Discovery Platform

**Finding your next home in Indore just got easier.** (`Search. Explore. Stay.`)  
Consumer Launch: **12 December 2026**

## Tech Stack
- Next.js (App Router) + React + TypeScript
- Tailwind CSS + Lucide Icons
- Server-rendered SEO pages with client-side interactive search, filters, shortlist, and forms

## Local Development
```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

## Production Build
```bash
cd frontend
npm run build
npm start
```

## Environment Variables
See `frontend/.env.example` for `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_IS_LAUNCHED`, `NEXT_PUBLIC_IS_STAGING`, `NEXT_PUBLIC_API_BASE_URL`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_GSC_VERIFICATION`, and `NEXT_PUBLIC_BING_VERIFICATION`.

## Backend API Integration
- `frontend/data/indore.ts` holds demonstration listings (`isDemo: true`) and Indore locality data.
- Set `NEXT_PUBLIC_API_BASE_URL` and replace `DEMO_HOSTELS` fetches in `/hostels-in-indore` and `/` when the AskEase backend API is ready.
