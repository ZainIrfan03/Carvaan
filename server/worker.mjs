import { env } from 'cloudflare:workers';
import { httpServerHandler } from 'cloudflare:node';
import { createServer } from 'node:http';
import assets from '../.build/client-assets.json';
import { renderPage } from '../src/render.jsx';
import appModule from './app.js';

function prepare(sql, params) {
  const statement = env.DB.prepare(sql);
  return params.length ? statement.bind(...params) : statement;
}

const store = {
  get: (sql, params = []) => prepare(sql, params).first(),
  all: async (sql, params = []) => (await prepare(sql, params).all()).results,
  run: async (sql, params = []) => {
    const result = await prepare(sql, params).run();
    return { changes: result.meta.changes };
  },
};

function limit(binding, message) {
  return async (req, res, next) => {
    const key = req.get('CF-Connecting-IP') || 'unknown';
    const { success } = await env[binding].limit({ key });
    if (success) return next();
    res.set('Retry-After', '60').status(429).json({ ok: false, message });
  };
}

const app = appModule.createApp({
  settings: env,
  store,
  renderPage,
  assets,
  siteUrl: env.SITE_URL,
  contactLimiter: limit('CONTACT_LIMIT', 'Too many attempts. Please try again in a few minutes.'),
  loginLimiter: limit('LOGIN_LIMIT', 'Too many login attempts. Try again later.'),
});

export default httpServerHandler(createServer(app));
