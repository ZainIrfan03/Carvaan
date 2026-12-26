# CARVAAN — Early-Access Waitlist Website

A standalone landing page + waitlist for **CARVAAN**, a motorcycle riding and group-tour app for riders in Pakistan.
It is **separate from the Flutter app** and deploys on its own.

- **Public site** — hero, problem, product intro, features, how it works, AI, safety, waitlist form, community, FAQ, footer, Privacy & Terms pages.
- **Working waitlist** — client + server validation, duplicate-email detection (case-insensitive), loading/success/error states, honeypot spam trap, rate limiting. Every signup is saved to a real database.
- **Admin dashboard** (`/admin`, password-protected) — totals, breakdowns, search, filters (city / frequency / feature), pagination, CSV export, delete.

## Stack
| Part | Choice |
|---|---|
| Frontend | React with JSX and the existing CSS. Express sends React-rendered HTML and the browser activates interactive components. esbuild creates both bundles. |
| Backend | Node.js 24+ and Express, with `helmet` (security headers/CSP), `express-rate-limit` |
| Database | SQLite (`node:sqlite`), file-based, with SQL migrations in `migrations/` |
| Tests | `npm test` — 45 end-to-end API checks |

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
Open `/admin`, sign in with the credentials from `.env`. Sessions last 8 hours (signed, HttpOnly, SameSite=Strict cookie). All `/api/admin/*` routes return 401 without a session; nothing private is public. **Registrations contain personal data — use a strong password and serve over HTTPS.**

## Database
Schema: `migrations/001_init.sql` — table `registrations` (`id, full_name, email, phone, city, motorcycle_model, riding_experience, riding_frequency, interested_features, marketing_consent, created_at`) with a unique case-insensitive index on email. Migrations run automatically at startup. Back up by copying the `.db` file (or use the admin CSV export).

## Deploy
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
├─ shared/        Route names, branding, contact links, signup choices and validation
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
- [ ] **Email sending is not included.** The site collects consented emails; send launch updates with a tool of your choice (export CSV → Mailchimp, Brevo, etc.).
- [ ] Have the Privacy Policy / Terms text reviewed for your situation.

## Content & branding notes
- The brand is **CARVAAN** everywhere; "MARSHALL" appears nowhere in this project.
- Feature wording is deliberately "planned/proposed"; there are no invented statistics, testimonials, ratings or launch dates.
- Phone/AI/SOS visuals are labelled **concept previews**, not real screenshots (the Flutter project has no suitable ones).
- Images: the hero and road photos are from the Flutter project's assets (`homebanner.jpg`, `coastImage.jpg`); confirm you have rights to use them publicly.
