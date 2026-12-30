# CARVAAN Website

A website for **CARVAAN**, a motorcycle riding and group-tour app for riders in Pakistan.

- The public site includes Features, How It Works, About Us, Contact Us, and a Google Play download page. Riders can join the launch waitlist at `/waitlist`.
- Contact Us validates submissions and saves messages to SQLite. The password-protected dashboard at `/admin` shows them in the contact inbox.
- The dashboard also manages waitlist registrations with search, filters, pagination, CSV export and deletion. Use the consent column when preparing the launch email list.

## Stack
| Part | Choice |
|---|---|
| Frontend | React with JSX and the existing CSS. Express sends React-rendered HTML and the browser activates interactive components. esbuild creates both bundles. |
| Backend | Node.js 24+ and Express, with `helmet` (security headers/CSP), `express-rate-limit` |
| Database | SQLite (`node:sqlite`), file-based, with SQL migrations in `migrations/` |
| Tests | `npm test` runs the end-to-end API checks |

## Run locally
```bash
npm install
cp .env.example .env        # then edit .env (see below)
npm start                   # http://localhost:3000
```
Use `npm run dev` to rebuild React and restart the server on changes. Run the tests with `npm test` (uses a throwaway database).

### Configure `.env`
| Variable | Purpose |
|---|---|
| `ADMIN_USERNAME`, `ADMIN_PASSWORD` | Login for `/admin`. Password must be 8+ characters. **Leave `ADMIN_PASSWORD` blank to disable the dashboard.** |
| `SESSION_SECRET` | Random 16+ char string. Generate: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `SITE_URL` | Your public URL (used in sitemap, canonical and social-share tags) |
| `DATABASE_PATH` | SQLite file location (default `./data/carvaan.db`) |
| `CONTACT_EMAIL` | Overrides the contact address on the Contact Us page and footer. |
| `SOCIAL_*_URL` | Overrides the public social links in `shared/site.cjs`. |
| `TRUST_PROXY` | Set to `1` on hosts behind a proxy (Render, Railway, Nginx) |

## Admin dashboard
Open `/admin` and sign in with the credentials from `.env`. The contact inbox opens first. Admin data routes require an authenticated session.

## Database
SQLite stores contact messages and waitlist registrations. The SQL files in `migrations/` run automatically at startup.

## Cloudflare Workers and D1

Cloudflare hosts the site at https://carvaan.hello-carvaan.workers.dev.
The Worker uses the same Express routes and React pages as the local server.
Its D1 binding, DB, stores Contact Us messages and waitlist registrations.

1. Run npm ci and sign in with npx cf auth login.
2. Apply any pending SQL migrations with npx cf d1 migrations apply fe47f0a0-895f-4db6-99e1-e13777ab7ec2.
3. Run npm run cloudflare:build.
4. Deploy with npx cf deploy --prebuilt. For first-time setup, pass --secrets-file with a file kept outside version control. Include ADMIN_PASSWORD and SESSION_SECRET.

For a local Worker preview, apply the migrations with `--local`, run `npm run cloudflare:build`, then run `npm run cloudflare:preview`.

## Deploy on a Node host

The app needs a Node host **with a persistent disk**, because SQLite is a file. (Serverless hosts such as Vercel/Netlify lose the file between runs — don't use them as-is.)

**Render / Railway / Fly.io (easy):**
1. Push this folder to GitHub.
2. Create a Web Service: build `npm install`, start `npm start`.
3. Attach a persistent disk/volume (e.g. mounted at `/data`) and set `DATABASE_PATH=/data/carvaan.db`.
4. Set env vars: `NODE_ENV=production`, `SITE_URL`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `SESSION_SECRET`, `TRUST_PROXY=1`, optionally `CONTACT_EMAIL`.
5. Add your custom domain (HTTPS is provided by the host).

**VPS (Ubuntu):** install Node 24+, `npm ci --omit=dev`, build with `npm run build`, run with `pm2 start server/index.js --name carvaan`, put Nginx (+ Let's Encrypt) in front, set `TRUST_PROXY=1`.

Moving to MySQL/PostgreSQL later: only `server/db.js` and the SQL in `server/index.js` touch the database.

## Project structure
```
carvaan-waitlist/
├─ src/           React pages, sections, shared components, form hooks and admin
├─ shared/        Site content, branding, contact validation and admin filter choices
├─ server/        Express API, page routes and SQLite connection
├─ migrations/    Database schema and upgrades
├─ public/        CSS, images, video, fonts and other static assets
├─ scripts/       Build, development and tests
├─ .env.example · package.json · README.md
```

## Before you go live — checklist
- [ ] Set a strong `ADMIN_PASSWORD` and unique `SESSION_SECRET`.
- [ ] Set `SITE_URL` to the real domain; set up HTTPS and a persistent disk.
- [ ] Add a real `CONTACT_EMAIL` (the Privacy Policy tells people to use the footer contact to request deletion).
- [ ] Add social links to the footer only when real accounts exist.
- [ ] Have the Privacy Policy / Terms text reviewed for your situation.
