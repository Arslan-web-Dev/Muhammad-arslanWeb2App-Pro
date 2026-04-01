# Setup Guide

## 1. Create Supabase resources

1. Create a Supabase project.
2. Enable email/password and Google OAuth in Authentication.
3. Run `database/schema.sql` in the SQL editor.
4. Copy the project URL, anon key, and service role key.

## 2. Configure the frontend

Create `frontend/.env` from the example file:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## 3. Configure the build engine

Create `build-engine/.env` from the example file:

```bash
PORT=4000
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
WORKER_CONCURRENCY=3
```

## 4. Install and run

```bash
npm install
npm run dev:frontend
npm run dev:engine
```

## 5. Suggested deployment split

- Frontend: Vercel or Netlify
- Build engine: Dockerized Node.js service on a VPS
- Database/Auth/Storage/Realtime: Supabase

## 6. Recommended next enhancements

- Replace placeholder dashboard data with live Supabase queries
- Connect form submissions to `projects` and `builds`
- Upload icons and ZIP bundles to storage
- Add queue persistence with a proper job runner such as BullMQ
- Generate signed storage URLs for completed downloads
