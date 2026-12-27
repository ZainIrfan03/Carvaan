const fs = require('node:fs/promises');
const path = require('node:path');
const esbuild = require('esbuild');
const { PAGE_COMPONENTS } = require('../shared/site.cjs');

const root = path.resolve(__dirname, '..');
const manifestPath = path.join(root, '.build', 'client-assets.json');
const common = { absWorkingDir: root, bundle: true, jsx: 'automatic', logLevel: 'info' };

function clientBuild(outdir = path.join(root, '.build', 'assets')) {
  const namespace = 'client-page';
  return {
    ...common,
    entryPoints: {
      ...Object.fromEntries(Object.keys(PAGE_COMPONENTS).map(page => [page, namespace + ':' + page])),
      styles: 'public/css/styles.css',
      adminStyles: 'public/css/admin.css',
    },
    outdir,
    entryNames: '[name]-[hash]',
    chunkNames: 'chunks/[name]-[hash]',
    format: 'esm',
    splitting: true,
    platform: 'browser',
    minify: true,
    metafile: true,
    external: ['/img/*', '/fonts/*'],
    define: { 'process.env.NODE_ENV': '"production"' },
    plugins: [{
      name: namespace,
      setup(build) {
        build.onResolve({ filter: /^client-page:/ }, args => ({
          path: args.path.slice(namespace.length + 1),
          namespace,
        }));
        build.onLoad({ filter: /.*/, namespace }, args => ({
          contents: [
            "import Page from './src/pages/" + PAGE_COMPONENTS[args.path] + ".jsx';",
            "import { hydratePage } from './src/client.jsx';",
            'hydratePage(Page);',
          ].join('\n'),
          resolveDir: root,
        }));
        build.onEnd(async result => {
          if (result.errors.length) return;
          const assets = { pages: {} };
          for (const [file, output] of Object.entries(result.metafile.outputs)) {
            const url = '/assets/' + path.relative(outdir, path.resolve(root, file)).split(path.sep).join('/');
            if (output.entryPoint?.startsWith(namespace + ':')) {
              assets.pages[output.entryPoint.slice(namespace.length + 1)] = url;
            }
            if (output.entryPoint === 'public/css/styles.css') assets.styles = url;
            if (output.entryPoint === 'public/css/admin.css') assets.adminStyles = url;
          }
          const json = JSON.stringify(assets) + '\n';
          const previous = await fs.readFile(manifestPath, 'utf8').catch(error => {
            if (error.code !== 'ENOENT') throw error;
            return null;
          });
          if (previous !== json) await fs.writeFile(manifestPath, json);
        });
      },
    }],
  };
}

const server = {
  ...common, entryPoints: ['src/render.jsx'], outfile: '.build/web.cjs',
  platform: 'node', target: 'node24', packages: 'external',
};

async function build() {
  await Promise.all([esbuild.build(clientBuild()), esbuild.build(server)]);
}

if (require.main === module) {
  build().catch(() => { process.exitCode = 1; });
}

module.exports = { build, clientBuild, server, root };
