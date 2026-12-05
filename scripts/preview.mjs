import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const extraArgs = process.argv.slice(2);
const hasPort = extraArgs.some(arg => arg === '--port' || arg.startsWith('--port='));
const hasEnvFile = extraArgs.some(arg => arg === '--env-file' || arg.startsWith('--env-file='));
const localDevVars = path.join(projectRoot, '.dev.vars');

function runNode(scriptRelPath, args = []) {
  const res = spawnSync(process.execPath, [path.join(projectRoot, scriptRelPath), ...args], {
    cwd: projectRoot,
    stdio: 'inherit',
    env: process.env,
  });
  if (res.status !== 0) {
    process.exit(res.status ?? 1);
  }
}

runNode('scripts/db-init.mjs');
runNode('scripts/run-framework.mjs', ['build']);

const startRes = spawnSync(
  process.execPath,
  [
    '--import',
    './scripts/sites-env.mjs',
    './node_modules/wrangler/bin/wrangler.js',
    'dev',
    '--config',
    'dist/server/wrangler.json',
    '--local',
    '--persist-to',
    '.wrangler/state',
    '--ip',
    '127.0.0.1',
    '--inspector-port',
    '0',
    ...(hasPort ? [] : ['--port', '8788']),
    ...(!hasEnvFile && existsSync(localDevVars) ? ['--env-file', localDevVars] : []),
    ...extraArgs,
  ],
  {
    cwd: projectRoot,
    stdio: 'inherit',
    env: process.env,
  },
);

process.exit(startRes.status ?? 0);
