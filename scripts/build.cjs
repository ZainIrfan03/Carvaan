const path = require('node:path');
const esbuild = require('esbuild');

const root = path.resolve(__dirname, '..');
const common = { absWorkingDir: root, bundle: true, jsx: 'automatic', logLevel: 'info' };
const browser = {
  ...common, entryPoints: ['src/client.jsx'], outfile: '.build/client.js',
  platform: 'browser', minify: true, define: { 'process.env.NODE_ENV': '"production"' },
};
const server = {
  ...common, entryPoints: ['src/render.jsx'], outfile: '.build/web.cjs',
  platform: 'node', target: 'node24', packages: 'external',
};

async function build() {
  await Promise.all([esbuild.build(browser), esbuild.build(server)]);
}

if (require.main === module) {
  build().catch(() => { process.exitCode = 1; });
}

module.exports = { build, browser, server, root };
