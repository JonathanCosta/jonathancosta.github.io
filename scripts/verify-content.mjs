#!/usr/bin/env node
/**
 * verify-content.mjs — valida conteúdo e procura placeholders no código-fonte.
 *
 * Uso: node scripts/verify-content.mjs [--warn-only]
 *
 * Escaneia src/, public/ e .github/ (código-fonte). dist/ é validado por
 * verify-dist.mjs e fica fora deste escopo. Não usa dependências.
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative, extname } from 'node:path';

const root = process.cwd();
const warnOnly = process.argv.includes('--warn-only');

const TEXT_EXT = new Set([
  '.astro', '.ts', '.tsx', '.js', '.mjs', '.cjs', '.json', '.md', '.mdx',
  '.css', '.html', '.yml', '.yaml', '.txt', '.svg', '.webmanifest', '.xml',
]);

const SKIP_DIRS = new Set([
  'node_modules', '.git', '.astro', '.opencode', 'graphify-out', 'coverage', 'dist',
]);

const RULES = [
  { id: 'TODO', re: /(?<![\p{L}\p{N}_])TODO(?![\p{L}\p{N}_])/gu, message: 'marcador TODO' },
  { id: 'FIXME', re: /(?<![\p{L}\p{N}_])FIXME(?![\p{L}\p{N}_])/gu, message: 'marcador FIXME' },
  { id: 'lorem', re: /lorem ipsum/gi, message: 'texto Lorem ipsum' },
  { id: 'pendente', re: /\[PENDENTE\]/g, message: 'placeholder [PENDENTE]' },
  { id: 'example-email', re: /\b(?:exemplo|example)@[a-z0-9.-]+\.[a-z]{2,}\b/gi, message: 'e-mail de exemplo' },
  { id: 'example-domain', re: /https?:\/\/(?:www\.)?example\.(?:com|org|net)\b/gi, message: 'domínio de exemplo' },
  { id: 'localhost', re: /https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?/gi, message: 'URL local' },
  { id: 'empty-anchor', re: /href\s*=\s*["']#["']/gi, message: 'link href="#"' },
];

const errors = [];
const warnings = [];
const scanned = [];
let filesChecked = 0;

async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

async function walk(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    if (entry.name.startsWith('.') && entry.name !== '.github') {
      if (SKIP_DIRS.has(entry.name)) continue;
    }
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      await walk(full);
    } else if (entry.isFile() && TEXT_EXT.has(extname(entry.name).toLowerCase())) {
      await scanFile(full);
    }
  }
}

function lineOf(text, index) {
  let line = 1;
  for (let i = 0; i < index; i += 1) {
    if (text[i] === '\n') line += 1;
  }
  return line;
}

async function scanFile(file) {
  const text = await readFile(file, 'utf8');
  filesChecked += 1;
  scanned.push({ file: relative(root, file), text });
  for (const rule of RULES) {
    rule.re.lastIndex = 0;
    let match;
    while ((match = rule.re.exec(text)) !== null) {
      errors.push({
        file: relative(root, file),
        line: lineOf(text, match.index),
        message: rule.message,
        excerpt: match[0],
      });
      if (match[0].length === 0) rule.re.lastIndex += 1;
    }
  }
}

function countMatches(text, re) {
  return (text.match(re) ?? []).length;
}

// Marcas explícitas de rascunho/não-publicação em disclosure de item publicado.
const DRAFT_RE = /(?:rascunho|draft|n[aã]o[- ]?publicad[oa]|n[aã]o[- ]?publicar)/i;

function isValidHttpsUrl(value) {
  if (!/^https:\/\//.test(value)) return false;
  try {
    return Boolean(new URL(value).hostname);
  } catch {
    return false;
  }
}

async function validateProjectData() {
  const file = join(root, 'src/data/projects.ts');
  if (!(await exists(file))) {
    warnings.push({ file: 'src/data/projects.ts', message: 'arquivo não encontrado' });
    return;
  }
  const text = await readFile(file, 'utf8');
  const start = text.indexOf('export const projects');
  const end = text.indexOf('export const publishedProjects');
  const dataText = start >= 0
    ? text.slice(start, end > start ? end : undefined)
    : text;
  const slugMatches = [...dataText.matchAll(/\bslug:\s*['"]([^'"]+)['"]/g)];
  const slugs = slugMatches.map((m) => m[1]);
  const unique = new Set(slugs);
  if (slugs.length !== unique.size) {
    errors.push({ file: 'src/data/projects.ts', line: 0, message: 'slugs duplicados', excerpt: slugs.join(', ') });
  }
  for (const slug of slugs) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      errors.push({ file: 'src/data/projects.ts', line: 0, message: `slug fora do padrão kebab-case: ${slug}`, excerpt: slug });
    }
  }

  // Blocos por projeto (entre um slug e o próximo), para checagens editoriais
  // que dependem do estado individual de cada item — sem hardcode de slugs.
  const blocks = slugMatches.map((match, i) => {
    const to = i + 1 < slugMatches.length ? slugMatches[i + 1].index : dataText.length;
    return { slug: match[1], block: dataText.slice(match.index, to), index: match.index };
  });

  const pendingSlugs = [];
  for (const { slug, block, index } of blocks) {
    const status = block.match(/publicationStatus:\s*['"]([^'"]*)['"]/)?.[1] ?? null;
    // Campo opcional: ausente é tratado como publicado (mesma regra do build).
    const isPublished = status === null || status === 'publicado';

    const hasValidationRequired = /validationRequired:\s*\[\s*['"]/.test(block);
    const hasPendingMetric = /requiresValidation:\s*true/.test(block);
    const hasPending = hasValidationRequired || hasPendingMetric;

    const techMatch = block.match(/technologies:\s*\[([^\]]*)\]/);
    const technologiesEmpty = Boolean(techMatch) && techMatch[1].trim() === '';

    const disclosure = block.match(/disclosure:\s*['"]([\s\S]*?)['"]/)?.[1] ?? '';
    const draftMark = disclosure && DRAFT_RE.test(disclosure);

    const line = lineOf(text, start + index);

    if (isPublished && hasValidationRequired) {
      errors.push({ file: 'src/data/projects.ts', line, message: `projeto publicado com validationRequired não vazio: ${slug}`, excerpt: slug });
    }
    if (isPublished && hasPendingMetric) {
      errors.push({ file: 'src/data/projects.ts', line, message: `métrica com requiresValidation=true em projeto publicado: ${slug}`, excerpt: slug });
    }
    if (isPublished && technologiesEmpty) {
      errors.push({ file: 'src/data/projects.ts', line, message: `tecnologias vazias em projeto publicado: ${slug}`, excerpt: slug });
    }
    if (isPublished && draftMark) {
      errors.push({ file: 'src/data/projects.ts', line, message: `disclosure de projeto publicado indica rascunho/não-publicação: ${slug}`, excerpt: slug });
    }

    if (!isPublished || hasPending) pendingSlugs.push(slug);
  }

  // Alerta (não falha): qualquer item ainda pendente no inventário não deve
  // constar na fonte pública. Como o arquivo inteiro é versionado/publico,
  // itens rascunho/validacao-pendente/com validationRequired são sinalizados
  // para tratamento antes da publicação, mesmo que o build já os filtre.
  if (pendingSlugs.length > 0) {
    warnings.push({
      file: 'src/data/projects.ts',
      message: `inventário com conteúdo pendente (${pendingSlugs.length}) — ${pendingSlugs.join(', ')}. Itens rascunho/validacao-pendente ou com validationRequired não devem constar na fonte pública; publique-os de fato ou remova-os do catálogo antes de publicar.`,
    });
  }

  const required = ['context', 'challenge', 'approach', 'decisions', 'role', 'technologies', 'visual', 'disclosure'];
  for (const field of required) {
    const count = countMatches(dataText, new RegExp(`\\b${field}:`, 'g'));
    if (count !== slugs.length) {
      errors.push({
        file: 'src/data/projects.ts',
        line: 0,
        message: `campo "${field}" aparece ${count}x para ${slugs.length} projetos`,
        excerpt: field,
      });
    }
  }

  for (const match of text.matchAll(/\b(?:demo|repository):\s*['"]([^'"]*)['"]/g)) {
    if (!isValidHttpsUrl(match[1])) {
      errors.push({
        file: 'src/data/projects.ts',
        line: lineOf(text, match.index),
        message: 'URL de demo/repositório deve ser https absoluta e bem formada',
        excerpt: match[0],
      });
    }
  }

  if (slugs.length === 0) {
    warnings.push({ file: 'src/data/projects.ts', message: 'nenhum projeto encontrado' });
  }
}

async function validateProjectModel() {
  const file = join(root, 'src/data/projects.ts');
  if (!(await exists(file))) return;
  const text = await readFile(file, 'utf8');
  const iface = text.match(/export interface Project \{([\s\S]*?)\n\}/)?.[1];
  if (!iface) {
    warnings.push({ file: 'src/data/projects.ts', message: 'interface Project não encontrada' });
    return;
  }
  const fields = [...iface.matchAll(/^\s*(\w+)\??:/gm)].map((match) => match[1]);
  const corpus = scanned.filter((item) => item.file.startsWith('src/')).map((item) => item.text).join('\n');
  for (const field of fields) {
    if (!new RegExp(`\\.${field}\\b`).test(corpus)) {
      errors.push({
        file: 'src/data/projects.ts',
        line: 0,
        message: `campo "Project.${field}" não é consumido em src/`,
        excerpt: field,
      });
    }
  }
}

async function validateSiteData() {
  const file = join(root, 'src/data/site.ts');
  if (!(await exists(file))) return;
  const text = await readFile(file, 'utf8');
  const url = text.match(/\burl:\s*['"]([^'"]+)['"]/)?.[1];
  if (url && !/^https:\/\//.test(url)) {
    errors.push({ file: 'src/data/site.ts', line: 0, message: 'site.url deve ser https', excerpt: url });
  }

  const emailLine = text.match(/\bemail:\s*([^\n]+)/)?.[1] ?? '';
  const emailLiteral = emailLine.match(/['"]([^'"]+@[^'"]+)['"]/)?.[1];
  const usesEnv = /PUBLIC_CONTACT_EMAIL/.test(emailLine);
  if (!emailLiteral && !usesEnv) {
    errors.push({ file: 'src/data/site.ts', line: 0, message: 'e-mail de contato ausente', excerpt: 'email' });
  } else if (emailLiteral && !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(emailLiteral)) {
    errors.push({ file: 'src/data/site.ts', line: 0, message: 'e-mail de contato inválido', excerpt: emailLiteral });
  }
  if (usesEnv && !emailLiteral) {
    warnings.push({
      file: 'src/data/site.ts',
      message: 'contato depende de PUBLIC_CONTACT_EMAIL — confirme o endereço antes de publicar',
    });
  }

  const freelance = text.match(/\bfreelance:\s*['"]([^'"]+)['"]/)?.[1];
  if (freelance && !/^https:\/\//.test(freelance)) {
    errors.push({ file: 'src/data/site.ts', line: 0, message: 'site.freelance deve ser https', excerpt: freelance });
  }
}

await walk(join(root, 'src'));
await walk(join(root, 'public'));
await walk(join(root, '.github'));
await validateProjectData();
await validateProjectModel();
await validateSiteData();

const report = [];
report.push(`[verify:content] ${filesChecked} arquivo(s) verificado(s)`);

if (warnings.length > 0) {
  report.push(`\n⚠ ${warnings.length} aviso(s):`);
  for (const w of warnings) report.push(`  - ${w.file}: ${w.message}`);
}

if (errors.length > 0) {
  report.push(`\n✖ ${errors.length} problema(s):`);
  for (const e of errors) {
    const where = e.line ? `${e.file}:${e.line}` : e.file;
    report.push(`  - ${where}: ${e.message}${e.excerpt ? ` (${e.excerpt})` : ''}`);
  }
} else {
  report.push('\n✔ nenhum placeholder ou padrão proibido encontrado');
}

console.log(report.join('\n'));

if (errors.length > 0 && !warnOnly) process.exitCode = 1;
