import { cloudflare } from '@cloudflare/vite-plugin';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [cloudflare()],
  publicDir: '.build/cloudflare-assets',
  oxc: { jsx: { runtime: 'automatic' } },
});
