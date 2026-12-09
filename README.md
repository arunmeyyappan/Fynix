# Fynix: your money, in orbit

Full-stack expense and income tracker. React + Vite + Tailwind frontend, Express + Node + MongoDB backend.

## Run it
You need Node 18+ and MongoDB 5+ (local, or a free Atlas cluster).

```bash
# 1. API
cd backend && cp .env.example .env     # fill in MONGODB_URI, JWT_SECRET, GOOGLE_CLIENT_ID
npm install && npm run dev             # http://localhost:5000

# 2. Web (new terminal)
cd frontend && cp .env.example .env    # fill in VITE_GOOGLE_CLIENT_ID
npm install && npm run dev             # http://localhost:5173
```

## Google sign-in
1. Google Cloud Console > APIs & Services > Credentials > Create OAuth client ID (Web application).
2. Add `http://localhost:5173` under Authorized JavaScript origins (and your live domain later).
3. Put the same client ID in `backend/.env` and `frontend/.env`.
The Google button always shows on the Sign in and Sign up pages. If it cannot load, a message explains why (usually a missing client ID or an origin that is not authorised in Google Cloud). Email/password works regardless.

## What is inside
- Auth: Google + email/password (bcrypt, JWT)
- Transactions: add / edit / delete, search, filters, pagination, CSV export
- Analytics: daily / weekly / monthly / yearly trends, category split, savings rate
- Budgets: monthly category limits with live progress and alerts
- Landing page, light theme by default with a dark theme toggle (remembered per browser)
- Budgets show remaining per category as a signed amount: limit 2000, spent 1000 shows 1,000 left; spent 2300 shows −300
- 15 currencies, responsive layout (sidebar on desktop, bottom dock on phones)

## Deploying globally
Frontend on Vercel or Netlify (set `VITE_API_URL` to your API URL), API on Render / Railway / Fly, database on MongoDB Atlas.
Set `CLIENT_URL` in the backend to your frontend origin.
