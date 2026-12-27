const { spawn } = require('node:child_process');
const esbuild = require('esbuild');
const { clientBuild, server, root } = require('./build.cjs');

async function start() {
  const contexts = await Promise.all([esbuild.context(clientBuild()), esbuild.context(server)]);
  try {
    await Promise.all(contexts.map(context => context.rebuild()));
    await Promise.all(contexts.map(context => context.watch()));
  } catch (error) {
    await Promise.all(contexts.map(context => context.dispose()));
    throw error;
  }
  const child = spawn(process.execPath, ['--watch', 'server/index.js'], { cwd: root, stdio: 'inherit' });
  function stop() { child.kill(); }
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
  child.once('exit', async (code) => {
    await Promise.all(contexts.map(context => context.dispose()));
    process.exitCode = code ?? 0;
  });
}

start().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
