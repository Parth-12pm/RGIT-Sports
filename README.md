# RGIT Sports & Yoga website

Next.js (App Router), TypeScript, Tailwind with shadcn-style components, Motion, Cloudinary.

## Run locally (Node 20.9+)
    npm install
    cp .env.example .env.local     # fill in the values
    npm run dev                    # http://localhost:3000

## Admin
- `/login` then `/admin`. Every list can be added to, deleted from and reordered.
- Team: add hierarchy levels, roles and members; each level uses large photo cards or a compact list.
- Press **Save changes** after editing or uploading.
- Messages from the contact form are listed under **Messages** (they are not emailed).

## Deploy
Set the variables from `.env.example` on the host. On serverless hosts (e.g. Vercel) `DATABASE_URL`
(PostgreSQL) is required, because files written to disk do not persist. Without it, content is saved to `./data`.
Set `NEXT_PUBLIC_SITE_URL` to the real address before building, for correct SEO links.

## Notes
- One shared admin password; sessions last 4 hours. Changing `RGIT_JWT_SECRET` logs everyone out.
- Login and contact rate limits are per server instance.
- Removing an image in the admin does not delete it from Cloudinary.
- Two admins saving at the same time: the last save wins.
- Starting content is in `lib/seed.ts`; it is used until the first save.

## Design notes
- Desi-maximalist ornament (truck-art bands, toran, rangoli, painted arch) sits at section edges and frames; content areas stay open.
- Loading screen: once per session, about 2 s, skippable (click, tap or Esc). Page changes use a short curtain wipe.
- All motion respects `prefers-reduced-motion`.
- Hero picture: upload a photo under Admin > Landing page > Hero image to replace the painted arch.

## Environment variables (just fill in the values)

Copy `.env.example` to `.env.local` (or add the same names in your host's dashboard), then run `npm run check:env`.
It lists which variables are set without printing them. The login page also shows a clear message if the password or JWT secret is missing.

| Variable | Used for |
|---|---|
| `RGIT_ADMIN_PASSWORD` | admin login (10+ characters) |
| `RGIT_JWT_SECRET` | signs the login cookie (32+ characters) |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | signed image uploads from the admin page |
| `NEXT_PUBLIC_SITE_URL` | canonical links and sitemap |
| `DATABASE_URL` | optional PostgreSQL (needed on serverless hosts) |

## Placeholders to replace

Text in square brackets (`[Name]`, `[committee email]`, `[@instagram_handle]`, `[Gymkhana room number and floor]`, notice dates) is edited in /admin.
Empty photo slots show a dashed "Photo placeholder" box. See `docs/IMAGE-SLOTS.md` for each slot, its size and where to upload it.

## Testing the APIs

With the site running: `PW=your-admin-password ./scripts/api-test.sh http://localhost:3000`.
It checks every route and API for the expected status code (pages 200, 404 page, login 200/401/403, protected routes 401, contact 200/400/403, content save 200/400/403, upload signature 200, logout 200). The contact endpoint allows 5 messages per IP per 15 minutes, so a second run straight away reports 429 for the last contact check.

## If messages or edits do not persist

Hosts such as Vercel have a read-only disk. Set `DATABASE_URL` (any PostgreSQL, for example Neon or Supabase free tier). Without it, contact messages are kept in memory only and are lost on restart; saving content in the admin shows an error instead of failing silently.

## Registrations

Visitors sign up at `/register` (events, team trials or volunteering). In /admin open **Registrations** to read them, delete them, or press **Download CSV** (opens in Excel or Google Sheets). Messages can be downloaded the same way.

## Chess levels

The home page chess game has an Easy, Hard and Extreme level (the engine is in `lib/chess-ai.ts`) and an Undo button. Extreme thinks for about 2 seconds per move.
