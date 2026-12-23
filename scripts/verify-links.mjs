#!/usr/bin/env node
/**
 * verify-links.mjs — verifica links externos declarados no código-fonte.
 *
 * Uso:
 *   node scripts/verify-links.mjs [--warn-only] [--timeout=12000]
 *
 * Lê src/data/site.ts, src/data/projects.ts, public/llms*.txt e, recursivamente,
 * src/pages e src/components. Deduplica URLs https.
 *
 * Classificação:
 * - internas do portfólio (origin = site.url, derivada sem duplicar o domínio)
 *   → ignoradas (rotas internas são validadas por verify-dist);
 * - demos declaradas em `demo:` de src/data/projects.ts → verificadas por HTTP
 *   MESMO quando same-origin (são aplicações independentes já publicadas);
 * - externas de outras origens → verificadas.
 * As URLs verificadas usam HEAD com fallback para GET. Requer rede.
 */
import { readdir, readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';

const root = process.cwd();
const warnOnly = process.argv.includes('--warn-only');
const timeoutArg = process.argv.find((arg) => arg.startsWith('--timeout='));
const timeout = timeoutArg ? Number(timeoutArg.split('=')[1]) : 12000;
const concurrency = 4;

const FILES = [
  'src/data/site.ts',
  'src/data/projects.ts',
  'public/llms.txt',
  'public/llms-full.txt',
];

// Diretórios de código-fonte que podem conter links externos (percorridos
// recursivamente). Fora deles: node_modules, dist, .astro e graphify-out.
const SRC_DIRS = ['src/pages', 'src/components'];

const TEXT_EXT = new Set([
  '.astro', '.tsx', '.ts', '.js', '.mjs', '.cjs', '.md', '.mdx', '.html', '.json',
]);

// Remove pontuação de fim de frase e delimitadores Markdown que poderiam
// sobrar da extração (ex.: `)` após `[texto](url)`, vírgula ou ponto final).
// O padrão já para em `)`, `,`, `<`, `>` e aspas; isto só cobre o restante.
const URL_RE = /https?:\/\/[^\s'"`)<>,]+/g;

function cleanUrl(raw) {
  return raw.replace(/[.,;:!?)\]]+$/, '');
}

// Normaliza trailing slash para comparar demo URLs independente da forma.
function normalizeUrl(url) {
  return url.replace(/\/+$/, '');
}

async function walk(dir, out = []) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) await walk(full, out);
    else if (entry.isFile() && TEXT_EXT.has(extname(entry.name).toLowerCase())) out.push(full);
  }
  return out;
}

async function collectUrls() {
  const files = FILES.map((file) => join(root, file));
  for (const dir of SRC_DIRS) files.push(...(await walk(join(root, dir))));

  const urls = new Set();
  for (const file of files) {
    let text;
    try {
      text = await readFile(file, 'utf8');
    } catch {
      continue;
    }
    for (const match of text.matchAll(URL_RE)) {
      const url = cleanUrl(match[0]);
      if (!/^https:\/\//.test(url)) continue;
      urls.add(url);
    }
  }
  return [...urls].sort();
}

// Deriva a origin do próprio site a partir de site.url (src/data/site.ts),
// com fallback para o `site:` de astro.config.mjs. Não duplica o domínio.
async function loadSiteOrigin() {
  const candidates = [
    ['src/data/site.ts', /\burl:\s*['"]([^'"]+)['"]/],
    ['astro.config.mjs', /\bsite:\s*['"]([^'"]+)['"]/],
  ];
  for (const [file, re] of candidates) {
    try {
      const text = await readFile(join(root, file), 'utf8');
      const url = text.match(re)?.[1];
      if (url) return new URL(url).origin;
    } catch { /* tenta o próximo */ }
  }
  return null;
}

// Conjunto normalizado das URLs declaradas em `demo:` do catálogo. São
// aplicações independentes já publicadas, verificadas mesmo quando same-origin.
async function loadDemoUrls() {
  const demos = new Set();
  try {
    const text = await readFile(join(root, 'src/data/projects.ts'), 'utf8');
    for (const match of text.matchAll(/\bdemo:\s*['"]([^'"]+)['"]/g)) {
      const url = match[1];
      if (/^https:\/\//.test(url)) demos.add(normalizeUrl(url));
    }
  } catch { /* sem catálogo: nenhuma demo */ }
  return demos;
}

async function request(url, method) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, {
      method,
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        // Headers de navegador: parte dos sites (ex.: Cloudflare) responde
        // 403/520 a checkers mesmo quando a página está acessível a pessoas.
        // Bloqueios persistentes (ex.: Udemy) continuam sendo reportados.
        'user-agent':
          'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'accept-language': 'pt-BR,pt;q=0.9,en;q=0.8',
        ...(method === 'GET' ? { range: 'bytes=0-2048' } : {}),
      },
    });
    return { status: response.status, finalUrl: response.url };
  } finally {
    clearTimeout(timer);
  }
}

async function check(url) {
  try {
    let result = await request(url, 'HEAD');
    if ([403, 405, 501].includes(result.status)) {
      result = await request(url, 'GET');
    }
    const ok = result.status >= 200 && result.status < 400;
    return { url, ok, status: result.status, note: ok ? '' : result.status === 403 ? 'pode bloquear bots' : '' };
  } catch (error) {
    return { url, ok: false, status: 0, note: error.name === 'AbortError' ? 'timeout' : error.message };
  }
}

async function runPool(items, worker) {
  const results = [];
  let index = 0;
  async function next() {
    while (index < items.length) {
      const current = index;
      index += 1;
      results[current] = await worker(items[current]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, next));
  return results;
}

const urls = await collectUrls();
const siteOrigin = await loadSiteOrigin();
const demos = await loadDemoUrls();

const originOf = (url) => {
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
};

const demoUrls = [];
const internalUrls = [];
const externalUrls = [];
for (const url of urls) {
  if (demos.has(normalizeUrl(url))) {
    demoUrls.push(url);
  } else if (siteOrigin && originOf(url) === siteOrigin) {
    internalUrls.push(url);
  } else {
    externalUrls.push(url);
  }
}

console.log(`[verify:links] ${urls.length} URL(s) coletada(s)`);
console.log(`[verify:links]   ${internalUrls.length} interna(s) do portfólio ignorada(s) (validadas por verify-dist)`);
console.log(`[verify:links]   ${demoUrls.length} demo(s) (same-origin) verificada(s)`);
console.log(`[verify:links]   ${externalUrls.length} externa(s) de outras origens verificada(s)`);

if (!siteOrigin) {
  console.log('[verify:links] ⚠ origem do site não determinada; tratando não-demos como externas.');
}

const toCheck = [...demoUrls, ...externalUrls];
if (toCheck.length === 0) {
  console.log('[verify:links] nenhuma URL para verificar (demos + externas)');
  process.exit(0);
}

console.log(`[verify:links] verificando ${toCheck.length} URL(s) (demos + externas) (timeout ${timeout} ms)...`);
const results = await runPool(toCheck, check);

const failures = results.filter((result) => !result.ok);
for (const result of results) {
  const mark = result.ok ? '✔' : '✖';
  const status = result.status || 'erro';
  const tag = demos.has(normalizeUrl(result.url)) ? ' [demo]' : '';
  console.log(`  ${mark} ${status}${tag} ${result.url}${result.note ? ` — ${result.note}` : ''}`);
}

console.log(
  `\n[verify:links] ${results.length - failures.length}/${results.length} acessível(is) ` +
    `(${demoUrls.length} demo(s) + ${externalUrls.length} externa(s))` +
    (failures.length ? ` — ${failures.length} falha(s)` : ''),
);

if (failures.length > 0 && !warnOnly) process.exitCode = 1;
