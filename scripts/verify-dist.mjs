#!/usr/bin/env node
/**
 * verify-dist.mjs — inspeciona o build estático em dist/.
 *
 * Uso: node scripts/verify-dist.mjs [--warn-only]
 *
 * Verifica rotas, metadados (canonical/OG/twitter), todos os blocos JSON-LD,
 * headings, imagens, links internos, sitemap, robots e noindex. Sem dependências.
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative, extname } from 'node:path';

const root = process.cwd();
const dist = join(root, 'dist');
const warnOnly = process.argv.includes('--warn-only');

const errors = [];
const warnings = [];

async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

function attrs(tag) {
  const out = {};
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/g;
  let match;
  while ((match = re.exec(tag)) !== null) {
    out[match[1].toLowerCase()] = match[3] ?? match[4] ?? match[5] ?? '';
  }
  return out;
}

function tags(html, name) {
  return html.match(new RegExp(`<${name}\\b[^>]*>`, 'gi')) ?? [];
}

function getMeta(html, key) {
  for (const tag of tags(html, 'meta')) {
    const a = attrs(tag);
    if ((a.name ?? a.property)?.toLowerCase() === key.toLowerCase()) return a.content ?? '';
  }
  return undefined;
}

function getCanonical(html) {
  for (const tag of tags(html, 'link')) {
    const a = attrs(tag);
    if (a.rel?.toLowerCase() === 'canonical') return a.href;
  }
  return undefined;
}

function isNoindex(html) {
  for (const tag of tags(html, 'meta')) {
    const a = attrs(tag);
    const key = (a.name ?? a['http-equiv'] ?? '').toLowerCase();
    const content = (a.content ?? '').toLowerCase();
    if ((key === 'robots' || key === 'googlebot' || key === 'x-robots-tag') && /noindex/.test(content)) {
      return true;
    }
  }
  return false;
}

function lineOf(text, index) {
  let line = 1;
  for (let i = 0; i < index; i += 1) if (text[i] === '\n') line += 1;
  return line;
}

function addError(page, message) {
  errors.push({ page, message });
}

async function walkHtml(dir, out = []) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) await walkHtml(full, out);
    else if (entry.isFile() && extname(entry.name).toLowerCase() === '.html') out.push(full);
  }
  return out;
}

function resolveInternal(href) {
  let path = href.split('#')[0].split('?')[0];
  try {
    path = decodeURIComponent(path);
  } catch { /* manter como está */ }
  if (path === '') return null;
  const target = path.startsWith('/') ? join(dist, path.slice(1)) : null;
  if (!target) return null;
  if (path.endsWith('/')) return join(target, 'index.html');
  if (extname(path)) return target;
  return target;
}

async function checkAsset(page, href) {
  if (!href || /^(?:https?:|data:|mailto:|tel:|javascript:|\/\/|#)/i.test(href)) return;
  if (!href.startsWith('/')) return;
  const target = resolveInternal(href);
  if (target && !(await exists(target))) {
    addError(page, `asset interno não encontrado: ${href}`);
  }
}

// Rota pública de uma página do build (null para 404.html).
function routeForPage(page) {
  if (page === 'index.html') return '/';
  if (page.endsWith('/index.html')) return `/${page.slice(0, -'/index.html'.length)}`;
  return null;
}

function normalizeUrl(url) {
  return url.replace(/\/+$/, '') || '/';
}

async function checkPage(file, siteUrl) {
  const page = relative(dist, file);
  const html = await readFile(file, 'utf8');
  const meta = { page, title: null, description: null, canonical: null, ogUrl: null, noindex: false };

  const htmlTag = tags(html, 'html')[0] ?? '';
  const lang = attrs(htmlTag).lang;
  if (lang !== 'pt-BR') addError(page, `lang="${lang ?? ''}" (esperado pt-BR)`);

  meta.title = html.match(/<title>([^<]*)<\/title>/i)?.[1]?.trim() ?? null;
  if (!meta.title) addError(page, 'title ausente ou vazio');

  meta.description = getMeta(html, 'description') ?? null;
  if (!meta.description) addError(page, 'meta description ausente');
  else if (meta.description.length < 40) warnings.push({ page, message: `meta description curta (${meta.description.length} caracteres)` });

  meta.noindex = isNoindex(html);

  meta.canonical = getCanonical(html) ?? null;
  if (!meta.canonical) {
    // Páginas noindex (ex.: 404) podem omitir canonical; indexáveis não podem.
    if (!meta.noindex) addError(page, 'canonical ausente');
  } else if (!/^https:\/\//.test(meta.canonical)) {
    addError(page, `canonical não absoluto: ${meta.canonical}`);
  }

  for (const key of ['og:title', 'og:description', 'og:image', 'og:url']) {
    if (!getMeta(html, key)) addError(page, `${key} ausente`);
  }
  if (!getMeta(html, 'twitter:card')) addError(page, 'twitter:card ausente');

  meta.ogUrl = getMeta(html, 'og:url') ?? null;

  // Canonical autorreferente para a rota esperada (páginas indexáveis).
  // 404 (noindex) é isenta de autorreferência; apenas precisa ser absoluta.
  const route = routeForPage(page);
  if (meta.canonical && !meta.noindex && route) {
    const expected = normalizeUrl(`${siteUrl}${route}`);
    if (normalizeUrl(meta.canonical) !== expected) {
      addError(page, `canonical não autorreferente: ${meta.canonical} (esperado ${expected})`);
    }
  }

  // og:url deve coincidir com o canonical.
  if (meta.canonical && meta.ogUrl && normalizeUrl(meta.ogUrl) !== normalizeUrl(meta.canonical)) {
    addError(page, `og:url difere do canonical: ${meta.ogUrl} vs ${meta.canonical}`);
  }

  const ogImage = getMeta(html, 'og:image');
  if (ogImage) {
    try {
      const url = new URL(ogImage);
      const asset = join(dist, url.pathname);
      if (!(await exists(asset))) addError(page, `og:image não existe no build: ${url.pathname}`);
    } catch {
      addError(page, `og:image inválida: ${ogImage}`);
    }
  }

  // og:image:width/height/type — valida quando presentes. Ausência de
  // dimensões é recomendação (warning), não bloqueio.
  const ogWidth = getMeta(html, 'og:image:width');
  const ogHeight = getMeta(html, 'og:image:height');
  const ogType = getMeta(html, 'og:image:type');
  const hasWidth = ogWidth !== undefined && ogWidth !== '';
  const hasHeight = ogHeight !== undefined && ogHeight !== '';
  if (hasWidth !== hasHeight) addError(page, 'og:image:width e og:image:height devem existir juntos');
  if (hasWidth && !/^\d+$/.test(ogWidth)) addError(page, `og:image:width inválido: ${ogWidth}`);
  if (hasHeight && !/^\d+$/.test(ogHeight)) addError(page, `og:image:height inválido: ${ogHeight}`);
  if (ogType !== undefined && ogType !== '' && !/^image\/[\w.+-]+$/i.test(ogType)) {
    addError(page, `og:image:type inválido: ${ogType}`);
  }
  if (ogImage && !hasWidth && !hasHeight) {
    warnings.push({ page, message: 'og:image sem og:image:width/height (recomendado para cards sociais)' });
  }

  // JSON-LD: valida TODOS os blocos, não apenas o primeiro.
  const ldScripts = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (ldScripts.length === 0) addError(page, 'JSON-LD ausente');
  ldScripts.forEach((match, index) => {
    try {
      const data = JSON.parse(match[1]);
      if (!data['@context'] || !data['@type']) {
        addError(page, `JSON-LD sem @context/@type (bloco ${index + 1}/${ldScripts.length})`);
      }
    } catch {
      addError(page, `JSON-LD inválido (bloco ${index + 1}/${ldScripts.length})`);
    }
  });

  const h1Count = (html.match(/<h1\b/gi) ?? []).length;
  if (h1Count !== 1) addError(page, `${h1Count} elemento(s) h1 (esperado 1)`);

  for (const tag of tags(html, 'img')) {
    const a = attrs(tag);
    if (!('alt' in a)) addError(page, `imagem sem alt: ${a.src ?? '(sem src)'}`);
    if (a.src) await checkAsset(page, a.src);
  }

  for (const tag of tags(html, 'script')) {
    const a = attrs(tag);
    if (a.src) await checkAsset(page, a.src);
  }

  for (const tag of tags(html, 'link')) {
    const a = attrs(tag);
    const rel = (a.rel ?? '').toLowerCase();
    if (['stylesheet', 'icon', 'preload', 'manifest', 'apple-touch-icon'].includes(rel)) {
      await checkAsset(page, a.href);
    }
  }

  for (const tag of tags(html, 'a')) {
    const href = attrs(tag).href;
    if (!href) {
      addError(page, 'link <a> sem href');
      continue;
    }
    if (/^http:\/\//i.test(href)) addError(page, `link inseguro (http): ${href}`);
    if (/^https?:\/\//i.test(href) || /^(?:mailto:|tel:|javascript:|#|\/\/)/i.test(href)) continue;
    const target = resolveInternal(href);
    if (!target) continue;
    const candidates = [target, `${target}.html`, join(target, 'index.html')];
    let ok = false;
    for (const candidate of candidates) {
      if (await exists(candidate)) { ok = true; break; }
    }
    if (!ok) addError(page, `link interno quebrado: ${href}`);
  }

  const forbidden = [
    { re: /(?<![\p{L}\p{N}_])TODO(?![\p{L}\p{N}_])/u, message: 'TODO no build' },
    { re: /(?<![\p{L}\p{N}_])FIXME(?![\p{L}\p{N}_])/u, message: 'FIXME no build' },
    { re: /lorem ipsum/i, message: 'Lorem ipsum no build' },
    { re: /\[PENDENTE\]/, message: '[PENDENTE] no build' },
    { re: /https?:\/\/(?:localhost|127\.0\.0\.1)/i, message: 'URL local no build' },
    { re: /Validação pendente/, message: 'texto "Validação pendente" no HTML público' },
    { re: /Rascunho interno/, message: 'texto "Rascunho interno" no HTML público' },
  ];
  for (const rule of forbidden) {
    const match = rule.re.exec(html);
    if (match) addError(page, `${rule.message} (linha ${lineOf(html, match.index)})`);
  }

  return meta;
}

async function loadSlugs() {
  const file = join(root, 'src/data/projects.ts');
  if (!(await exists(file))) return [];
  const text = await readFile(file, 'utf8');
  const start = text.indexOf('export const projects');
  const end = text.indexOf('export const publishedProjects');
  const dataText = start >= 0 ? text.slice(start, end > start ? end : undefined) : text;
  const positions = [];
  const blockRe = /\bslug:\s*'([^']+)'/g;
  let match;
  while ((match = blockRe.exec(dataText)) !== null) {
    positions.push({ slug: match[1], index: match.index });
  }
  const published = [];
  for (let i = 0; i < positions.length; i += 1) {
    const { slug, index } = positions[i];
    const nextIndex = i + 1 < positions.length ? positions[i + 1].index : dataText.length;
    const block = dataText.slice(index, nextIndex);
    const status = block.match(/publicationStatus:\s*'([^']+)'/)?.[1];
    if (!status || status === 'publicado') published.push(slug);
  }
  return published;
}

async function loadSiteUrl() {
  const file = join(root, 'astro.config.mjs');
  if (!(await exists(file))) return 'https://jonathancosta.github.io';
  const text = await readFile(file, 'utf8');
  return text.match(/\bsite:\s*['"]([^'"]+)['"]/)?.[1] ?? 'https://jonathancosta.github.io';
}

function locToDistFile(loc) {
  let pathname;
  try {
    pathname = new URL(loc).pathname;
  } catch {
    return null;
  }
  const rel = pathname.replace(/^\/+/, '');
  if (pathname.endsWith('/')) return join(dist, rel, 'index.html');
  return join(dist, rel);
}

async function main() {
  if (!(await exists(dist))) {
    console.error('[verify:dist] dist/ não encontrado. Rode `npm run build` primeiro.');
    process.exitCode = 1;
    return;
  }

  const siteUrl = normalizeUrl(await loadSiteUrl());
  const slugs = await loadSlugs();

  const expected = ['/', '/sobre/', '/projetos/', ...slugs.map((slug) => `/projetos/${slug}/`)];
  for (const route of expected) {
    const file = join(dist, route.slice(1), 'index.html');
    if (!(await exists(file))) addError('dist', `rota esperada sem HTML: ${route}`);
  }
  if (!(await exists(join(dist, '404.html')))) addError('dist', '404.html ausente');
  if (!(await exists(join(dist, 'robots.txt')))) addError('dist', 'robots.txt ausente');
  if (!(await exists(join(dist, 'og-portfolio.svg')))) {
    warnings.push({ page: 'dist', message: 'og-portfolio.svg não encontrado em dist/' });
  }

  const pages = await walkHtml(dist);
  if (pages.length === 0) addError('dist', 'nenhum HTML encontrado');

  const metas = [];
  const noindexPages = [];
  for (const page of pages) {
    const meta = await checkPage(page, siteUrl);
    metas.push(meta);
    if (meta.noindex) noindexPages.push(meta);
  }

  // Titles e descriptions duplicados entre páginas indexáveis.
  const titleSeen = new Map();
  const descSeen = new Map();
  for (const meta of metas) {
    if (meta.noindex) continue;
    if (meta.title) {
      const list = titleSeen.get(meta.title) ?? [];
      list.push(meta.page);
      titleSeen.set(meta.title, list);
    }
    if (meta.description) {
      const list = descSeen.get(meta.description) ?? [];
      list.push(meta.page);
      descSeen.set(meta.description, list);
    }
  }
  for (const [title, pageList] of titleSeen) {
    if (pageList.length > 1) addError('dist', `title duplicado entre páginas: "${title}" (${pageList.join(', ')})`);
  }
  for (const [description, pageList] of descSeen) {
    if (pageList.length > 1) {
      const preview = description.length > 60 ? `${description.slice(0, 60)}…` : description;
      addError('dist', `meta description duplicada entre páginas (${pageList.join(', ')}): "${preview}"`);
    }
  }

  const sitemapFiles = (await readdir(dist)).filter((name) => /^sitemap.*\.xml$/i.test(name));
  if (sitemapFiles.length === 0) {
    addError('dist', 'sitemap*.xml ausente');
  } else {
    const sitemap = (await Promise.all(sitemapFiles.map((name) => readFile(join(dist, name), 'utf8')))).join('\n');
    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replaceAll('&amp;', '&'));
    const normalizedLocs = new Set(locs.map(normalizeUrl));
    for (const route of expected) {
      const expectedUrl = normalizeUrl(`${siteUrl}${route}`);
      if (!normalizedLocs.has(expectedUrl)) {
        addError('sitemap', `URL ausente no sitemap: ${expectedUrl}`);
      }
    }
    if (locs.some((loc) => /\/404\/?$/.test(loc))) addError('sitemap', 'sitemap inclui /404');

    // Sitemap não deve listar arquivos auxiliares de LLM (customPages removido).
    if (locs.some((loc) => /\/llms(?:-full)?\.txt\/?$/.test(loc))) {
      addError('sitemap', 'sitemap inclui /llms.txt ou /llms-full.txt');
    }

    // lastmod artificial (data "agora" injetada em serialize) não pode aparecer
    // em entradas <url> do sitemap. O índice (<sitemap>) é gerado pelo plugin.
    for (const block of sitemap.matchAll(/<url>[\s\S]*?<\/url>/g)) {
      if (/<lastmod>/.test(block[0])) addError('sitemap', 'lastmod artificial em entrada de URL no sitemap');
    }

    // URLs noindex não podem aparecer no sitemap.
    const noindexUrls = new Set();
    for (const np of noindexPages) {
      if (np.canonical) noindexUrls.add(normalizeUrl(np.canonical));
      const route = routeForPage(np.page);
      if (route) noindexUrls.add(normalizeUrl(`${siteUrl}${route}`));
    }
    for (const loc of locs) {
      if (noindexUrls.has(normalizeUrl(loc))) addError('sitemap', `sitemap inclui URL noindex: ${loc}`);
    }

    // Cada loc deve corresponder a um artefato real no build (página ou ativo público).
    const siteOrigin = new URL(siteUrl).origin;
    for (const loc of locs) {
      let origin;
      try {
        origin = new URL(loc).origin;
      } catch {
        addError('sitemap', `loc inválido: ${loc}`);
        continue;
      }
      if (origin !== siteOrigin) {
        warnings.push({ page: 'sitemap', message: `loc fora do domínio do site: ${loc}` });
        continue;
      }
      const file = locToDistFile(loc);
      if (!file || !(await exists(file))) {
        addError('sitemap', `loc sem artefato no build: ${loc}`);
      }
    }
  }

  const robots = await readFile(join(dist, 'robots.txt'), 'utf8').catch(() => '');
  if (!/sitemap:/i.test(robots)) warnings.push({ page: 'robots.txt', message: 'sem referência a Sitemap' });

  const lines = [`[verify:dist] ${pages.length} página(s) HTML verificada(s)`];
  if (warnings.length) {
    lines.push(`\n⚠ ${warnings.length} aviso(s):`);
    for (const w of warnings) lines.push(`  - ${w.page}: ${w.message}`);
  }
  if (errors.length) {
    lines.push(`\n✖ ${errors.length} problema(s):`);
    for (const e of errors) lines.push(`  - ${e.page}: ${e.message}`);
  } else {
    lines.push('\n✔ rotas, metas, headings, assets e links internos OK');
  }
  console.log(lines.join('\n'));

  if (errors.length > 0 && !warnOnly) process.exitCode = 1;
}

await main();
