const fs = require('node:fs/promises');
const path = require('node:path');
const esbuild = require('esbuild');
const { clientBuild, root } = require('./build.cjs');

async function buildAssets() {
  const directory = path.join(root, '.build', 'cloudflare-assets');
  await fs.rm(directory, { recursive: true, force: true });
  await fs.cp(path.join(root, 'public'), directory, { recursive: true });
  await esbuild.build(clientBuild(path.join(directory, 'assets')));
  await fs.writeFile(path.join(directory, '_headers'), [
    '/assets/*', '  Cache-Control: public, max-age=31536000, immutable',
    '/img/*', '  Cache-Control: public, max-age=604800',
    '/fonts/*', '  Cache-Control: public, max-age=604800',
    '/video/*', '  Cache-Control: public, max-age=604800',
    '',
  ].join('\n'));
}

buildAssets().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
