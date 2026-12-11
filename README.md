# OfficeMind online approvals

1. Create a Postgres database (Neon, Supabase, or your own server reachable from the internet).
2. `cp .env.example .env` and fill in `DATABASE_URL`, `API_KEY`, `APP_URL`.
3. `npm install && npm run db:push` creates the `om_*` tables.
4. Deploy to Vercel (root directory `web`, same three variables), or `npm run build && npm start` behind HTTPS.
5. Check: `curl -H "Authorization: Bearer $API_KEY" $APP_URL/api/health`

In the OfficeMind project:
- set the approval node's **Answer link** to your `https://` address;
- create `settings/approval_online.json` containing `{"api_key": "<same API_KEY>"}`.

The app checks for answers every 20 seconds. Answers are kept online while it is closed.
