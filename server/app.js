'use strict';
const crypto = require('crypto');
const express = require('express');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');

const { BRAND, ROUTES, SOCIAL_PROFILES } = require('../shared/site.cjs');
const { validateContact } = require('../shared/validateContact.cjs');
const { validateWaitlist } = require('../shared/validateWaitlist.cjs');
function createApp({ settings, store, renderPage, assets, siteUrl, contactLimiter, loginLimiter, mountAssets }) {
  const IS_PROD = settings.NODE_ENV === 'production';
  const contactEmail = settings.CONTACT_EMAIL || BRAND.email;
  const CONTACT_EMAIL = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(contactEmail) ? contactEmail : '';
  const profiles = SOCIAL_PROFILES.map(({ id, label, env, url }) => {
    const value = settings[env] || url;
    const valid = URL.canParse(value) && new URL(value).protocol === 'https:';
    return { id, label, url: valid ? value : '' };
  });
  const SITE_URL = siteUrl.replace(/\/$/, '');
  const ADMIN_USER = settings.ADMIN_USERNAME || 'admin';
  const ADMIN_PASSWORD = settings.ADMIN_PASSWORD || '';
  const SESSION_SECRET = settings.SESSION_SECRET || '';
  const SESSION_HOURS = 8;
  const adminEnabled = ADMIN_PASSWORD.length >= 8 && SESSION_SECRET.length >= 16;

  const app = express();
  if (settings.TRUST_PROXY) app.set('trust proxy', Number(settings.TRUST_PROXY) || settings.TRUST_PROXY);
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
  app.use('/api/admin', (_req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
  });
  app.use(express.json({ limit: '16kb' }));
  app.use(cookieParser());

  // ---------- Public API ----------
  const submitLimiter = contactLimiter ?? rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: { ok: false, message: 'Too many attempts. Please try again in a few minutes.' },
  });

  app.get('/api/health', (_req, res) => res.json({ ok: true }));

  app.post('/api/contact', submitLimiter, async (req, res) => {
    const body = req.body || {};
    if (typeof body.website === 'string' && body.website.trim()) return res.status(201).json({ ok: true });
    const { errors, data } = validateContact(body);
    if (Object.keys(errors).length) {
      return res.status(400).json({ ok: false, message: 'Please check the highlighted fields.', errors });
    }
    await store.run('INSERT INTO contact_messages (name, email, phone, message) VALUES (?, ?, ?, ?)', [data.name, data.email, data.phone, data.message]);
    res.status(201).json({ ok: true });
  });

  app.post('/api/waitlist', submitLimiter, async (req, res) => {
    const body = req.body || {};
    if (typeof body.website === 'string' && body.website.trim()) return res.status(201).json({ ok: true });
    const { errors, data } = validateWaitlist(body);
    if (Object.keys(errors).length) {
      return res.status(400).json({ ok: false, message: 'Please check the highlighted fields.', errors });
    }
    await store.run(`
      INSERT INTO registrations (
        full_name, email, city, age_group, phone, motorcycle_model,
        riding_experience, riding_frequency, interested_features, marketing_consent
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(lower(email)) DO UPDATE SET
        age_group = excluded.age_group,
        marketing_consent = excluded.marketing_consent,
        phone = COALESCE(registrations.phone, excluded.phone),
        motorcycle_model = COALESCE(registrations.motorcycle_model, excluded.motorcycle_model),
        riding_experience = COALESCE(registrations.riding_experience, excluded.riding_experience),
        riding_frequency = COALESCE(registrations.riding_frequency, excluded.riding_frequency),
        interested_features = COALESCE(registrations.interested_features, excluded.interested_features)
      WHERE registrations.age_group IS NULL
    `, [
      data.full_name, data.email, data.city, data.age_group, data.phone || null,
      data.motorcycle_model || null, data.riding_experience || null, data.riding_frequency || null,
      data.interested_features || null, Number(data.marketing_consent),
    ]);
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
    next();
  }

  const signInLimiter = loginLimiter ?? rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false, message: { ok: false, message: 'Too many login attempts. Try again later.' } });

  app.post('/api/admin/login', signInLimiter, (req, res) => {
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
  app.get('/api/admin/contact-messages', requireAdmin, async (req, res) => {
    const limit = Math.min(200, Math.max(1, Number.parseInt(req.query.limit, 10) || 200));
    const { total } = await store.get('SELECT COUNT(*) AS total FROM contact_messages');
    const page = Math.min(Math.max(1, Math.ceil(total / limit)), Math.max(1, Number.parseInt(req.query.page, 10) || 1));
    const rows = await store.all(
      'SELECT id, name, email, phone, message, created_at FROM contact_messages ORDER BY id DESC LIMIT ? OFFSET ?',
      [limit, (page - 1) * limit],
    );
    res.json({ ok: true, rows, total, page, limit });
  });

  // ---------- Admin data ----------
  function buildFilter(q) {
    const where = [];
    const params = [];
    if (q.search) {
      where.push('(full_name LIKE ? ESCAPE \'\\\' OR email LIKE ? ESCAPE \'\\\' OR city LIKE ? ESCAPE \'\\\' OR motorcycle_model LIKE ? ESCAPE \'\\\' OR phone LIKE ? ESCAPE \'\\\')');
      const search = `%${String(q.search).slice(0, 100).replace(/[\\%_]/g, '\\$&')}%`;
      params.push(search, search, search, search, search);
    }
    if (q.city) { where.push('city = ? COLLATE NOCASE'); params.push(String(q.city).slice(0, 60)); }
    if (q.frequency) { where.push('riding_frequency = ?'); params.push(String(q.frequency).slice(0, 60)); }
    if (q.feature) { where.push('interested_features = ?'); params.push(String(q.feature).slice(0, 60)); }
    return { clause: where.length ? 'WHERE ' + where.join(' AND ') : '', params };
  }

  app.get('/api/admin/registrations', requireAdmin, async (req, res) => {
    const { clause, params } = buildFilter(req.query);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 25, 1), 200);
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const total = (await store.get(`SELECT COUNT(*) c FROM registrations ${clause}`, params)).c;
    const rows = await store.all(`SELECT * FROM registrations ${clause} ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?`, [...params, limit, (page - 1) * limit]);
    res.json({ ok: true, total, page, limit, rows });
  });

  app.get('/api/admin/stats', requireAdmin, async (_req, res) => {
    const total = (await store.get('SELECT COUNT(*) c FROM registrations')).c;
    const last7 = (await store.get("SELECT COUNT(*) c FROM registrations WHERE created_at >= strftime('%Y-%m-%dT%H:%M:%SZ','now','-7 days')")).c;
    const today = (await store.get("SELECT COUNT(*) c FROM registrations WHERE substr(created_at,1,10) = strftime('%Y-%m-%d','now')")).c;
    const cities = await store.all("SELECT city, COUNT(*) c FROM registrations GROUP BY city COLLATE NOCASE ORDER BY c DESC, city LIMIT 100");
    const frequencies = await store.all("SELECT COALESCE(riding_frequency,'Not answered') k, COUNT(*) c FROM registrations GROUP BY k ORDER BY c DESC");
    const features = await store.all("SELECT COALESCE(interested_features,'Not answered') k, COUNT(*) c FROM registrations GROUP BY k ORDER BY c DESC");
    res.json({ ok: true, total, last7, today, cities, frequencies, features });
  });

  const csvCell = (v) => {
    let s = v == null ? '' : String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // neutralise spreadsheet formula injection
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  app.get('/api/admin/export.csv', requireAdmin, async (req, res) => {
    const { clause, params } = buildFilter(req.query);
    const rows = await store.all(`SELECT * FROM registrations ${clause} ORDER BY created_at DESC, id DESC`, params);
    const cols = ['id', 'full_name', 'email', 'phone', 'city', 'motorcycle_model', 'riding_experience', 'riding_frequency', 'interested_features', 'marketing_consent', 'created_at', 'age_group'];
    const csv = '﻿' + [cols.join(','), ...rows.map((r) => cols.map((c) => csvCell(r[c])).join(','))].join('\r\n') + '\r\n';
    res.set({ 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="carvaan-registrations-${new Date().toISOString().slice(0, 10)}.csv"` });
    res.send(csv);
  });

  app.delete('/api/admin/registrations/:id', requireAdmin, async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (!Number.isInteger(id)) return res.status(400).json({ ok: false, message: 'Invalid id.' });
    const r = await store.run('DELETE FROM registrations WHERE id = ?', [id]);
    res.json({ ok: r.changes > 0 });
  });

  // ---------- SEO + static ----------
  function sendPage(res, page, status = 200, sharePath) {
    if (page === 'admin') res.set({ 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
    res.status(status).type('html').send(renderPage({
      page, email: CONTACT_EMAIL, profiles, year: new Date().getFullYear(),
    }, SITE_URL, assets, sharePath));
  }

  app.get('/robots.txt', (_req, res) => res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`));
  app.get('/sitemap.xml', (_req, res) => {
    const urls = Object.entries(ROUTES).filter(([page]) => page !== 'admin').map(([, url]) => url);
    res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE_URL}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
  });

  app.get(BRAND.share.path, (_req, res) => sendPage(res, 'home', 200, BRAND.share.path));
  app.get('/index.html', (_req, res) => res.redirect(301, ROUTES.home));
  app.get('/sign-up', (_req, res) => res.redirect(302, ROUTES.waitlist));
  for (const [page, url] of Object.entries(ROUTES)) {
    app.get(url, (_req, res) => sendPage(res, page));
  }
  for (const page of ['privacy', 'terms', 'admin']) {
    app.get(ROUTES[page] + '.html', (_req, res) => res.redirect(301, ROUTES[page]));
  }
  app.get('/404.html', (_req, res) => sendPage(res, 'notFound', 404));
  if (mountAssets) mountAssets(app);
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

  return app;
}

module.exports = { createApp };
