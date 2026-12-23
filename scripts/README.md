# scripts/ — ferramentas de verificação

Scripts Node sem dependências externas, usados pelos agentes e pelo CI local.
Todos rodam a partir da raiz do projeto.

| Script | Comando | O que faz |
|---|---|---|
| `verify-all.mjs` | `npm run verify` | Roda `check` + `build` + `verify:content` + `verify:dist`; o conteúdo inclui `public/llms*.txt`, páginas e componentes. |
| `verify-all.mjs --links` | `npm run verify:full` | O mesmo, incluindo links externos. |
| `verify-content.mjs` | `npm run verify:content` | Procura placeholders, valida slugs/campos de `projects.ts`, `public/llms*.txt`, páginas/componentes e o formato de `site.ts`. |
| `verify-dist.mjs` | `npm run verify:dist` | Inspeciona `dist/`: rotas, `lang`, `h1`, title/description, canonical, OG, JSON-LD, imagens, links internos, sitemap e robots. |
| `verify-links.mjs` | `npm run verify:links` | Coleta URLs de `site.ts`, `projects.ts`, `public/llms*.txt`, `src/pages` e `src/components`; ignora same-origin do próprio portfólio (validadas por `verify-dist`), mas verifica as demos `demo:` e as externas via HEAD/GET; depende de rede. |

## Flags

- `--warn-only`: reporta problemas sem sair com código 1.
- `--skip-build` (`verify-all`): reaproveita o `dist/` existente.
- `--links` (`verify-all`): inclui a checagem de rede.
- `--timeout=12000` (`verify-links`): timeout por requisição em ms.

## Quando usar

- **Antes de concluir qualquer tarefa:** `npm run verify`.
- **Antes de publicar:** `npm run verify:full`.
- **Depois de mexer em conteúdo:** `npm run verify:content`.
- **Depois de mexer em layout/SEO/rotas:** `npm run build && npm run verify:dist`.
- **Depois de trocar links:** `npm run verify:links`.

## Limites

- `verify-dist` faz análise estática de HTML; não substitui Lighthouse nem teste
  manual em navegador.
- `verify-links` depende de rede e pode receber 403 de sites que bloqueiam bots.
  Nesse caso, confirme manualmente antes de tratar como quebrado.
- `verify-links` ignora URLs da própria origem do portfólio (derivada de
  `site.url` em `src/data/site.ts`), **exceto** as demos declaradas em `demo:`
  de `projects.ts`, que são aplicações independentes já publicadas e são
  verificadas mesmo quando same-origin; rotas internas são validadas por
  `verify-dist`, e a checagem HTTP pós-deploy é uma validação separada.
- Nenhum script altera arquivos de produto.
