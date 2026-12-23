#!/usr/bin/env node
/**
 * verify-all.mjs — roda a suíte de verificação do projeto.
 *
 * Uso:
 *   node scripts/verify-all.mjs            # check + build + content + dist
 *   node scripts/verify-all.mjs --links    # inclui links externos
 *   node scripts/verify-all.mjs --skip-build
 */
import { spawnSync } from 'node:child_process';

const args = new Set(process.argv.slice(2));
const skipBuild = args.has('--skip-build');
const withLinks = args.has('--links');

const steps = [
  { name: 'astro check', command: 'npm', args: ['run', 'check'] },
  ...(skipBuild ? [] : [{ name: 'astro build', command: 'npm', args: ['run', 'build'] }]),
  { name: 'conteúdo', command: 'node', args: ['scripts/verify-content.mjs'] },
  { name: 'dist', command: 'node', args: ['scripts/verify-dist.mjs'] },
  ...(withLinks ? [{ name: 'links externos', command: 'node', args: ['scripts/verify-links.mjs'] }] : []),
];

const results = [];

for (const step of steps) {
  console.log(`\n▶ ${step.name}`);
  const started = Date.now();
  const result = spawnSync(step.command, step.args, {
    stdio: 'inherit',
    shell: process.platform === 'win32',
    env: process.env,
  });
  const duration = ((Date.now() - started) / 1000).toFixed(1);
  results.push({ name: step.name, ok: result.status === 0, duration });
}

console.log('\n──────── resumo ────────');
for (const result of results) {
  console.log(`  ${result.ok ? '✔' : '✖'} ${result.name} (${result.duration}s)`);
}

const failed = results.filter((result) => !result.ok);
if (failed.length > 0) {
  console.log(`\n${failed.length} etapa(s) falharam.`);
  process.exitCode = 1;
} else {
  console.log('\nTodas as etapas passaram.');
}
