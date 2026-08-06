# MindSpace — AI-Powered Mental Wellness Platform

A full-stack application (React frontend + Node/Express API + **Supabase**
Postgres database & Auth) for student and professional mental wellness:
journaling with AI emotion analysis, mood tracking, personalised
recommendations, a supportive chat assistant, self-assessments, counselling
booking, gamification, and an admin dashboard.

This is a working starter/scaffold: authentication, database, and all core
features run against your own free Supabase project. External integrations
(Spotify live API, Google Books live API, and a real AI model for
journal/chat analysis) are wired with clear extension points — the app
already works fully without any of those keys, using curated fallback data
and a transparent keyword-based emotion analyser.

---

## 1. Project structure

```
mindspace/
├── backend/          Node.js + Express + Supabase API
│   ├── config/         Supabase client
│   ├── sql/             schema.sql — run this in Supabase's SQL Editor
│   ├── routes/          REST endpoints
│   ├── middleware/     Supabase auth-token verification
│   ├── utils/            AI analysis logic
│   └── server.js
└── frontend/          React (Vite) + Tailwind CSS
    └── src/
        ├── pages/       One component per screen
        ├── components/  Sidebar, Navbar, MoodSelector, etc.
        ├── context/      Auth context (Supabase session token)
        └── services/     Axios API client
```

## 2. Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- A free [Supabase](https://supabase.com) account
- VS Code (or any editor)

## 3. Create your Supabase project

1. Go to https://supabase.com → sign up / log in → **New Project**.
2. Pick an organisation, name the project (e.g. `mindspace`), set a database
   password (save it somewhere, though the app doesn't need it directly),
   choose a region, and create the project. It takes 1-2 minutes to spin up.
3. Once ready, go to the **SQL Editor** (left sidebar) → **New query**.
4. Open `backend/sql/schema.sql` from this project, copy its entire content,
   paste it into the SQL editor, and click **Run**. This creates all tables
   (`profiles`, `journals`, `moods`, `counsellors`, `appointments`,
   `notifications`), sets up Row Level Security, a trigger that auto-creates
   a profile when someone signs up, and seeds 3 sample counsellors.
5. Go to **Project Settings → API**. You'll need two values from here:
   - **Project URL** (looks like `https://xxxxx.supabase.co`)
   - **service_role key** (under "Project API keys" — click "Reveal" to see
     it). This key has full database access and must stay on the backend
     only — never put it in frontend code.

### Optional: turn off "confirm email" for faster local testing

By default Supabase requires email confirmation before login. For local
development this means you'd need real email delivery configured. To skip
this while testing:
- Go to **Authentication → Providers → Email** in the Supabase dashboard
- Turn **"Confirm email"** OFF

You can turn it back on later for production.

## 4. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and fill in:

```
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
CLIENT_URL=http://localhost:5173
```

Everything else in `.env.example` (AI API, Spotify, Google Books) is
**optional** — the app has working fallbacks for all of them.

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:5000`. Check `http://localhost:5000/api/health`
to confirm it's up.

## 5. Frontend setup

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The app runs at `http://localhost:5173`.

## 6. Try it out

1. Sign up for a new account on the frontend.
2. If "Confirm email" is OFF (see step 3), you're logged in immediately.
   If it's ON, check your inbox for a confirmation link before logging in.
3. To test the **Admin dashboard**: after signing up, go to the Supabase
   dashboard → **Table Editor → profiles**, find your row, and change its
   `role` column from `user` to `admin`. Log out and log back in on the
   frontend — you'll now see the Admin link in the sidebar.

## 7. Wiring up real external APIs (optional)

- **AI journal/chat analysis**: `backend/utils/aiAnalysis.js` has a
  keyword-based analyser used by default, and an `analyseWithAI()` function
  with a working example call to the Anthropic Messages API. Set `AI_API_KEY`
  and swap in your preferred provider/model if needed.
- **Spotify**: `backend/data/playlists.js` has curated links used today. For
  live playlists, set `SPOTIFY_CLIENT_ID` / `SPOTIFY_CLIENT_SECRET` and add a
  small service that requests a token from Spotify's Client Credentials flow.
- **Google Books**: `backend/data/books.js` has a curated list. For live
  results, set `GOOGLE_BOOKS_API_KEY` and call the Google Books API directly.
- **Email**: Supabase sends confirmation and password-reset emails itself
  (via its built-in email service, rate-limited on the free tier). For
  production-volume email, connect a custom SMTP provider under
  **Project Settings → Auth → SMTP Settings** in the Supabase dashboard.

## 8. Key features implemented

- Auth via Supabase: signup, login, email confirmation, forgot/reset password
- Journal CRUD with AI-detected emotions, risk level, and supportive suggestions
- Mood tracker with weekly/monthly trend chart (Recharts)
- Recommendations: quotes, books, playlists, activities (filterable by emotion)
- Rule-based chat assistant with crisis-language detection and safe messaging
- Self-assessments (stress, anxiety, burnout, sleep) with scored results
- Counselling: browse counsellors, book/cancel sessions
- Notifications table + preferences endpoint
- Gamification: streaks, points, badges
- Search across journals, books, quotes, playlists, activities
- Admin dashboard: platform stats, flagged (high-risk) journal entries, user list

## 9. Notes on safety content

The "Emergency Support" behavior is a *supportive nudge*, not a substitute for
real crisis services: when high-risk language is detected in a journal entry
or chat message, the app encourages the user to contact a trusted person, a
counsellor (bookable in-app), or a crisis helpline. Please review and adapt
the wording in `backend/utils/aiAnalysis.js` and `backend/routes/chat.routes.js`
to include region-appropriate helpline numbers before using this with real
users.

## 10. Deployment (as originally planned)

- Frontend → Vercel (set `VITE_API_URL` to your deployed backend URL)
- Backend → Render (set all `backend/.env` variables in Render's dashboard)
- Database & Auth → Supabase (already cloud-hosted)
