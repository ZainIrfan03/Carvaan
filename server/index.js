'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const path = require('path');
const crypto = require('crypto');
const fs = require('fs');
const express = require('express');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const { db } = require('./db');

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const { BRAND, ROUTES, SOCIAL_PROFILES } = require('../shared/site.cjs');
const { validateContact } = require('../shared/validateContact.cjs');
const { renderPage } = require('../.build/web.cjs');
const contactEmail = process.env.CONTACT_EMAIL || BRAND.email;
const CONTACT_EMAIL = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(contactEmail) ? contactEmail : '';
const profiles = SOCIAL_PROFILES.map(({ id, label, env, url }) => {
  const value = process.env[env] || url;
  const valid = URL.canParse(value) && new URL(value).protocol === 'https:';
  return { id, label, url: valid ? value : '' };
});
const SITE_URL = (process.env.SITE_URL || `http://localhost:${PORT}`).replace(/\/$/, '');
const ADMIN_USER = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
const SESSION_SECRET = process.env.SESSION_SECRET || '';
const SESSION_HOURS = 8;
const adminEnabled = ADMIN_PASSWORD.length >= 8 && SESSION_SECRET.length >= 16;

const app = express();
if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY) || process.env.TRUST_PROXY);
app.disable('x-powered-by');
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:'],
        fontSrc: ["'self'"],
        connectSrc: ["'self'"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"],
        formAction: ["'self'"],
        upgradeInsecureRequests: IS_PROD ? [] : null,
      },
    },
    crossOriginEmbedderPolicy: false,
  })
);
app.use(express.json({ limit: '16kb' }));
app.use(cookieParser());

// ---------- Prepared statements ----------
const contactStmt = db.prepare('INSERT INTO contact_messages (name, email, phone, message) VALUES (?, ?, ?, ?)');
const contactCount = db.prepare('SELECT COUNT(*) AS total FROM contact_messages');
const contactPage = db.prepare('SELECT id, name, email, phone, message, created_at FROM contact_messages ORDER BY id DESC LIMIT ? OFFSET ?');

// ---------- Public API ----------
const submitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, message: 'Too many attempts. Please try again in a few minutes.' },
});

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.post('/api/contact', submitLimiter, (req, res) => {
  const body = req.body || {};
  if (typeof body.website === 'string' && body.website.trim()) return res.status(201).json({ ok: true });
  const { errors, data } = validateContact(body);
  if (Object.keys(errors).length) {
    return res.status(400).json({ ok: false, message: 'Please check the highlighted fields.', errors });
  }
  contactStmt.run(data.name, data.email, data.phone, data.message);
  res.status(201).json({ ok: true });
});


// ---------- Admin auth (signed, HttpOnly, SameSite=Strict cookie) ----------
const sign = (payload) => crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
function makeToken() {
  const exp = Date.now() + SESSION_HOURS * 3600 * 1000;
  const p = `${ADMIN_USER}.${exp}`;
  return `${p}.${sign(p)}`;
}
function tokenValid(token) {
  if (!adminEnabled || typeof token !== 'string') return false;
  const i = token.lastIndexOf('.');
  if (i < 0) return false;
  const p = token.slice(0, i);
  const sig = Buffer.from(token.slice(i + 1));
  const good = Buffer.from(sign(p));
  if (sig.length !== good.length || !crypto.timingSafeEqual(sig, good)) return false;
  const exp = Number(p.split('.').pop());
  return Number.isFinite(exp) && exp > Date.now();
}
const safeEq = (a, b) => {
  const ha = crypto.createHash('sha256').update(String(a)).digest();
  const hb = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
};
function requireAdmin(req, res, next) {
  if (!adminEnabled) return res.status(503).json({ ok: false, message: 'Admin is not configured. Set ADMIN_PASSWORD and SESSION_SECRET.' });
  if (!tokenValid(req.cookies.carvaan_admin)) return res.status(401).json({ ok: false, message: 'Please sign in.' });
  res.set('Cache-Control', 'no-store');
  next();
}

const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false, message: { ok: false, message: 'Too many login attempts. Try again later.' } });

app.post('/api/admin/login', loginLimiter, (req, res) => {
  if (!adminEnabled) return res.status(503).json({ ok: false, message: 'Admin is not configured. Set ADMIN_PASSWORD (8+ chars) and SESSION_SECRET (16+ chars) in .env.' });
  const { username, password } = req.body || {};
  const ok = safeEq(username || '', ADMIN_USER) & safeEq(password || '', ADMIN_PASSWORD);
  if (!ok) return res.status(401).json({ ok: false, message: 'Incorrect username or password.' });
  res.cookie('carvaan_admin', makeToken(), { httpOnly: true, sameSite: 'strict', secure: IS_PROD, maxAge: SESSION_HOURS * 3600 * 1000, path: '/' });
  res.json({ ok: true });
});
app.post('/api/admin/logout', (_req, res) => {
  res.clearCookie('carvaan_admin', { path: '/' });
  res.json({ ok: true });
});
app.get('/api/admin/me', requireAdmin, (_req, res) => res.json({ ok: true, user: ADMIN_USER }));
app.get('/api/admin/contact-messages', requireAdmin, (req, res) => {
  const limit = Math.min(200, Math.max(1, Number.parseInt(req.query.limit, 10) || 200));
  const { total } = contactCount.get();
  const page = Math.min(Math.max(1, Math.ceil(total / limit)), Math.max(1, Number.parseInt(req.query.page, 10) || 1));
  const rows = contactPage.all(limit, (page - 1) * limit);
  res.json({ ok: true, rows, total, page, limit });
});

// ---------- Admin data ----------
function buildFilter(q) {
  const where = [];
  const params = {};
  if (q.search) {
    where.push('(full_name LIKE @s ESCAPE \'\\\' OR email LIKE @s ESCAPE \'\\\' OR city LIKE @s ESCAPE \'\\\' OR motorcycle_model LIKE @s ESCAPE \'\\\' OR phone LIKE @s ESCAPE \'\\\')');
    params.s = `%${String(q.search).slice(0, 100).replace(/[\\%_]/g, '\\$&')}%`;
  }
  if (q.city) { where.push('city = @city COLLATE NOCASE'); params.city = String(q.city).slice(0, 60); }
  if (q.frequency) { where.push('riding_frequency = @freq'); params.freq = String(q.frequency).slice(0, 60); }
  if (q.feature) { where.push('interested_features = @feat'); params.feat = String(q.feature).slice(0, 60); }
  return { clause: where.length ? 'WHERE ' + where.join(' AND ') : '', params };
}

app.get('/api/admin/registrations', requireAdmin, (req, res) => {
  const { clause, params } = buildFilter(req.query);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 25, 1), 200);
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const total = db.prepare(`SELECT COUNT(*) c FROM registrations ${clause}`).get(params).c;
  const rows = db.prepare(`SELECT * FROM registrations ${clause} ORDER BY created_at DESC, id DESC LIMIT @limit OFFSET @offset`).all({ ...params, limit, offset: (page - 1) * limit });
  res.json({ ok: true, total, page, limit, rows });
});

app.get('/api/admin/stats', requireAdmin, (_req, res) => {
  const total = db.prepare('SELECT COUNT(*) c FROM registrations').get().c;
  const last7 = db.prepare("SELECT COUNT(*) c FROM registrations WHERE created_at >= strftime('%Y-%m-%dT%H:%M:%SZ','now','-7 days')").get().c;
  const today = db.prepare("SELECT COUNT(*) c FROM registrations WHERE substr(created_at,1,10) = strftime('%Y-%m-%d','now')").get().c;
  const cities = db.prepare("SELECT city, COUNT(*) c FROM registrations GROUP BY city COLLATE NOCASE ORDER BY c DESC, city LIMIT 100").all();
  const frequencies = db.prepare("SELECT COALESCE(riding_frequency,'Not answered') k, COUNT(*) c FROM registrations GROUP BY k ORDER BY c DESC").all();
  const features = db.prepare("SELECT COALESCE(interested_features,'Not answered') k, COUNT(*) c FROM registrations GROUP BY k ORDER BY c DESC").all();
  res.json({ ok: true, total, last7, today, cities, frequencies, features });
});

const csvCell = (v) => {
  let s = v == null ? '' : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // neutralise spreadsheet formula injection
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
app.get('/api/admin/export.csv', requireAdmin, (req, res) => {
  const { clause, params } = buildFilter(req.query);
  const rows = db.prepare(`SELECT * FROM registrations ${clause} ORDER BY created_at DESC, id DESC`).all(params);
  const cols = ['id', 'full_name', 'email', 'phone', 'city', 'motorcycle_model', 'riding_experience', 'riding_frequency', 'interested_features', 'marketing_consent', 'created_at'];
  const csv = '﻿' + [cols.join(','), ...rows.map((r) => cols.map((c) => csvCell(r[c])).join(','))].join('\r\n') + '\r\n';
  res.set({ 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="carvaan-registrations-${new Date().toISOString().slice(0, 10)}.csv"` });
  res.send(csv);
});

app.delete('/api/admin/registrations/:id', requireAdmin, (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (!Number.isInteger(id)) return res.status(400).json({ ok: false, message: 'Invalid id.' });
  const r = db.prepare('DELETE FROM registrations WHERE id = ?').run(id);
  res.json({ ok: r.changes > 0 });
});

// ---------- SEO + static ----------
const clientPath = path.join(__dirname, '..', '.build', 'client.js');
const assetVersion = fs.statSync(clientPath).mtimeMs.toString(36);
const assetUrl = '/assets/client.js?v=' + assetVersion;

function sendPage(res, page, status = 200) {
  if (page === 'admin') res.set('X-Robots-Tag', 'noindex, nofollow');
  res.status(status).type('html').send(renderPage({
    page, email: CONTACT_EMAIL, profiles, year: new Date().getFullYear(),
  }, SITE_URL, assetUrl));
}

app.get('/robots.txt', (_req, res) => res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`));
app.get('/sitemap.xml', (_req, res) => {
  const urls = Object.entries(ROUTES).filter(([page]) => page !== 'admin').map(([, url]) => url);
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE_URL}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
});

const pub = path.join(__dirname, '..', 'public');
app.get('/assets/client.js', (_req, res) => res.sendFile(clientPath, { dotfiles: 'allow' }));
app.get('/index.html', (_req, res) => res.redirect(301, ROUTES.home));
app.get(['/sign-up', '/waitlist'], (_req, res) => res.redirect(301, ROUTES.download));
for (const [page, url] of Object.entries(ROUTES)) {
  app.get(url, (_req, res) => sendPage(res, page));
}
for (const page of ['privacy', 'terms', 'admin']) {
  app.get(ROUTES[page] + '.html', (_req, res) => res.redirect(301, ROUTES[page]));
}
app.get('/404.html', (_req, res) => sendPage(res, 'notFound', 404));
app.use(express.static(pub, { index: false, maxAge: IS_PROD ? '7d' : 0, setHeaders: (res, p) => { if (/\.(html)$/.test(p)) res.setHeader('Cache-Control', 'no-cache'); } }));
app.use((req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ ok: false, message: 'Not found.' });
  sendPage(res, 'notFound', 404);
});
app.use((err, _req, res, _next) => {
  if (err && err.type === 'entity.parse.failed') return res.status(400).json({ ok: false, message: 'Invalid request.' });
  if (err && err.status >= 400 && err.status < 500) return res.status(err.status).json({ ok: false, message: 'Invalid request.' });
  console.error(err);
  res.status(500).json({ ok: false, message: 'Server error.' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`CARVAAN running at ${SITE_URL}`);
    if (!adminEnabled) console.log('[admin] Disabled: set ADMIN_PASSWORD (8+ chars) and SESSION_SECRET (16+ chars) in .env to enable /admin');
  });
}
module.exports = app;
