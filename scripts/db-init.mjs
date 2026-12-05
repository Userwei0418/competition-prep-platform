import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { configureToolEnvironment } from './tool-environment.mjs';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
configureToolEnvironment(projectRoot);

const runtimeDir = path.join(projectRoot, '.sites-runtime');
for (const dir of [
  runtimeDir,
  path.dirname(process.env.WRANGLER_LOG_PATH),
  process.env.WRANGLER_REGISTRY_PATH,
  process.env.MINIFLARE_REGISTRY_PATH,
]) {
  mkdirSync(dir, { recursive: true });
}

const configPath = path.join(runtimeDir, 'd1-init.wrangler.json');
writeFileSync(
  configPath,
  JSON.stringify(
    {
      name: 'jift-competition-db-init',
      compatibility_date: '2026-05-15',
      d1_databases: [
        {
          binding: 'DB',
          database_name: 'site-creator-d1',
          database_id: '00000000-0000-4000-8000-000000000000',
        },
      ],
    },
    null,
    2,
  ),
);

const idempotentSql = [
  'CREATE TABLE IF NOT EXISTS `ledger_overrides` (`owner` text NOT NULL, `id` text NOT NULL, `revision` integer NOT NULL, `record` text NOT NULL, PRIMARY KEY(`owner`, `id`));',
  'CREATE TABLE IF NOT EXISTS `competition_overrides` (`id` text PRIMARY KEY NOT NULL, `revision` integer NOT NULL, `record` text NOT NULL, `updated_at` text NOT NULL);',
  'CREATE TABLE IF NOT EXISTS `experience_posts` (`id` text PRIMARY KEY NOT NULL, `competition_id` text NOT NULL, `track_name` text NOT NULL, `edition` text NOT NULL, `award` text NOT NULL, `title` text NOT NULL, `author_name` text NOT NULL, `author_grade` text NOT NULL, `author_student_no` text, `prep_timeline` text NOT NULL, `pitfalls` text NOT NULL, `advice` text NOT NULL, `resource_links` text NOT NULL, `status` text NOT NULL, `created_at` text NOT NULL, `reviewed_at` text);',
  'CREATE INDEX IF NOT EXISTS `experience_posts_competition_idx` ON `experience_posts` (`competition_id`);',
  'CREATE INDEX IF NOT EXISTS `experience_posts_status_idx` ON `experience_posts` (`status`);',
].join(' ');

const wranglerCli = path.join(projectRoot, 'node_modules', 'wrangler', 'bin', 'wrangler.js');
const persistDir = path.join(projectRoot, '.wrangler', 'state');

const res = spawnSync(
  process.execPath,
  [
    wranglerCli,
    'd1',
    'execute',
    'site-creator-d1',
    '--local',
    '--persist-to',
    persistDir,
    '--config',
    configPath,
    '--command',
    idempotentSql,
  ],
  {
    cwd: projectRoot,
    stdio: 'inherit',
    env: process.env,
  },
);

if (res.status !== 0) {
  console.error('[db:init] 本地 SQLite/D1 数据表初始化未成功，请检查 Node 与依赖安装情况。');
  process.exit(res.status ?? 1);
}
console.log('[db:init] 本地 SQLite/D1 数据表已就绪 (.wrangler/state)。');
