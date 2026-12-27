const fs = require('node:fs/promises');
const path = require('node:path');
const esbuild = require('esbuild');
const { browser, root } = require('./build.cjs');

async function buildAssets() {
  const directory = path.join(root, '.build', 'cloudflare-assets');
  await fs.rm(directory, { recursive: true, force: true });
  await fs.cp(path.join(root, 'public'), directory, { recursive: true });
  await esbuild.build({ ...browser, outfile: path.join(directory, 'assets', 'client.js') });
}

buildAssets().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
