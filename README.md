# Web2App Pro

Web2App Pro is a Supabase-first SaaS starter that turns URLs, GitHub repositories, or uploaded bundles into desktop and Android build jobs.

## Workspace layout

- `frontend/` React + Tailwind + Framer Motion product UI
- `build-engine/` lightweight Node.js service for queueing and build orchestration
- `database/schema.sql` Supabase schema, policies, storage buckets, and realtime setup
- `docs/setup.md` setup and deployment guide

## Quick start

1. Install dependencies with `npm install`
2. Copy `frontend/.env.example` to `frontend/.env`
3. Copy `build-engine/.env.example` to `build-engine/.env`
4. Apply `database/schema.sql` inside Supabase SQL editor
5. Run `npm run dev:frontend` and `npm run dev:engine`
