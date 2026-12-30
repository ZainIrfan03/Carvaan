import { bindings, defineConfig } from 'cf/config';

export default defineConfig(({ mode }) => ({
  accountId: 'f3db15512155455c1ea8b1ddae4b5875',
  worker: {
    name: 'carvaan',
    entrypoint: './server/worker.mjs',
    compatibilityDate: '2026-12-27',
    compatibilityFlags: ['nodejs_compat'],
    workersDev: true,
    previewUrls: false,
    domains: [],
    env: {
      DB: bindings.d1({ id: 'fe47f0a0-895f-4db6-99e1-e13777ab7ec2', name: 'carvaan' }),
      SITE_URL: bindings.text(mode === 'development' ? 'http://localhost:8787' : 'https://carvaan.hello-carvaan.workers.dev'),
      NODE_ENV: bindings.text(mode === 'development' ? 'development' : 'production'),
      ADMIN_USERNAME: bindings.text('admin'),
      ADMIN_PASSWORD: bindings.secret(),
      SESSION_SECRET: bindings.secret(),
      CONTACT_LIMIT: bindings.rateLimit({ namespace: '1101', simple: { limit: 5, period: 60 } }),
      LOGIN_LIMIT: bindings.rateLimit({ namespace: '1102', simple: { limit: 3, period: 60 } }),
    },
    observability: { enabled: true },
  },
}));
