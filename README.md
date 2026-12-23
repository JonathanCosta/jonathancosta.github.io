# Jonathan Martins — Portfólio V2 (MVP)

MVP editorial e visual do portfólio profissional de Jonathan Martins. O projeto foi estruturado com Astro em geração estática, React apenas para interações específicas, TypeScript e Tailwind CSS 4 compilado no build.

## Objetivo

Apresentar uma identidade profissional única para dois públicos:

- Clientes que procuram desenvolvimento, sustentação, integrações e consultoria técnica.
- Empresas e recrutadores que desejam avaliar trajetória, especialidades, decisões de engenharia e projetos autorais.

A mensagem central é: **tecnologia que conecta aplicações, operações e infraestrutura**.

## Stack

- Astro 7 — páginas, layouts, conteúdo e geração estática.
- React 19 — filtros de projetos e explorador de camadas interativo.
- TypeScript — tipagem de conteúdo e componentes.
- Tailwind CSS 4 — plugin Vite e pipeline de estilos.
- GitHub Actions — verificação, build e publicação no GitHub Pages.
- `@astrojs/sitemap` — geração do sitemap.

## Prévia visual

Abra `preview.html` no navegador para visualizar a página inicial sem instalar dependências. Essa prévia é um snapshot visual da home; a implementação completa e fonte de verdade do projeto está em `src/`, incluindo catálogo e páginas individuais dos projetos.

## Requisitos

- Node.js 22.22.0 ou superior.
- npm 10 ou superior.

O arquivo `.nvmrc` registra a versão de referência do Node.

## Executar localmente

```bash
npm install
npm run dev
```

Acesse o endereço local informado pelo Astro no terminal. A primeira instalação gera `package-lock.json`; mantenha esse arquivo versionado para fixar as versões resolvidas e facilitar builds reprodutíveis.

## Validar e gerar a versão estática

```bash
npm run check          # tipos e diagnósticos do Astro
npm run build          # gera dist/
npm run preview        # prévia do build
npm run verify         # check + build + conteúdo + dist
npm run verify:full    # verify + links externos (precisa de rede)
```

O conteúdo de produção será gerado em `dist/`. Os scripts de verificação ficam em
`scripts/` e não têm dependências externas; veja `scripts/README.md`.

## Ambiente de agentes (OpenCode)

O projeto tem configuração própria em `.opencode/`:

- `AGENTS.md` — contexto central e regras de trabalho.
- `.opencode/agents/` — agente primário `portfolio-lead` e especialistas
  (`planner`, `architect`, `ux-a11y`, `perf-seo`, `content`, `qa`,
  `security-privacy`, `pwa-offline`).
- `.opencode/skills/` — skills genéricas curadas + skills específicas do projeto.
- `.opencode/commands/` — `/gate`, `/qa`, `/audit`, `/content-audit`, `/a11y`,
  `/seo`, `/links`, `/ship`.
- `.opencode/prompts/` — gates, handoffs e informações pendentes.
- `.opencode/rules/hard-rules.md` — regras obrigatórias carregadas em toda sessão.

Nenhuma fase avança sem aprovação explícita do titular. O push é sempre executado
pelo usuário, nunca por um agente.

## Estrutura

```text
src/
├── components/          # Componentes Astro reutilizáveis
│   └── react/           # Interações React hidratadas sob demanda
├── data/                # Perfil e catálogo editorial de projetos
├── layouts/             # Layout base, SEO e metadados
├── pages/               # Início, sobre, catálogo e páginas de cases
└── styles/              # Design tokens e estilos globais
public/                  # Favicon, Open Graph e ativos estáticos
.github/workflows/       # Build, verificações e deploy
```

## Conteúdo já preparado

- Página inicial com posicionamento, especialidades, experiência, laboratório, competências, processo e contato.
- Catálogo de projetos com filtros por categoria e busca por texto/tecnologia.
- Página individual para cada estudo de caso.
- Página Sobre com trajetória e princípios de trabalho.
- Tema claro, escuro e sistema.
- Navegação móvel acessível.
- Metadados SEO, Open Graph, canonical e dados estruturados Person.
- Sitemap e página 404.
- Workflow de deploy para GitHub Pages.

## Onde editar o conteúdo

- Perfil, URL e contato: `src/data/site.ts`.
- Projetos e respectivos estudos de caso: `src/data/projects.ts`.
- Página inicial: `src/pages/index.astro`.
- Página Sobre: `src/pages/sobre.astro`.
- Identidade e layout: `src/styles/global.css`.

## Modelo de dados

O conteúdo é tipado e centralizado:

- `src/data/site.ts` — nome, título, URL, contato, GitHub, 99Freelas, formação,
  ano inicial e localização.
- `src/data/projects.ts` — interface `Project` e catálogo de estudos de caso.

Regras:

- Toda página consome os dados; não duplique texto em `.astro`.
- `slug` é URL pública: alterar exige redirect/justificativa.
 - `category` e `kind` devem ser coerentes editorialmente; essa relação não é
   uma garantia automática completa do script.
- `npm run verify:content` falha se um campo da interface não for consumido, se
  houver slug duplicado/fora do padrão ou placeholder proibido.

Detalhes em `docs/MODELO_DE_DADOS.md`.

## Configuração de contato

O e-mail público confirmado é `jonathan-m.costa@hotmail.com` e já é o padrão em
`src/data/site.ts`. Para sobrescrever sem alterar o código, use `.env`:

```bash
PUBLIC_CONTACT_EMAIL=outro-endereco@dominio.com
```

No deploy, a variável de repositório `PUBLIC_CONTACT_EMAIL` (**Settings → Secrets and
variables → Actions → Variables**) tem precedência. Se ela não existir, o build usa o
endereço confirmado. Não inclua credenciais ou segredos no frontend.

`PUBLIC_CONTACT_EMAIL` é opcional e possui fallback para o endereço confirmado.
`DEV_ALLOWED_HOSTS` também é opcional e aceita uma lista separada por vírgulas para
desenvolvimento local; não contém hosts reais por padrão.

## GitHub Pages

O endereço configurado é `https://jonathancosta.github.io`, assumindo que o repositório de publicação será o repositório especial `JonathanCosta.github.io`.

O workflow publica o conteúdo de `dist/` quando houver push na branch `main`. Em **Settings → Pages**, selecione a origem **GitHub Actions**.
No CI, a instalação usa `npm ci` e a validação usa `npm run verify`.

Não altere os repositórios nem os caminhos dos demais projetos publicados no GitHub Pages, como `lista-compras`.

## Estado editorial e limites conhecidos

- O catálogo atual publica 23 projetos. Em 2026-12-13, o titular revisou 23
  itens, autorizou 22 e excluiu integralmente `migracao-wordpress-woocommerce`;
  o case Marlon Abboud foi autorizado e publicado depois.
- O nome público de SmartCheck é **mercadinho**; o de Friccao é **dimdim**.
  Os slugs `smartcheck-lista-de-compras` e `friccao` permanecem estáveis.
- Confidencialidade, autoria e implementação foram revisadas. Cases profissionais
  continuam anonimizados quando necessário. A hierarquia de competências não foi
  especificamente confirmada e permanece pendente.
- Screenshots reais continuam adiados; os espaços atuais permanecem.
- Google Fonts são mantidas com `display=swap` e `preconnect`; não há analytics.
  PWA não foi adotada como recurso do portfólio.
- O OG padrão usa PNG 1200×630. A antiga exceção SVG foi superada no código/build
  local; a validação social real após deploy ainda está pendente.
- O `npm audit` de 2026-12-13 registrou quatro vulnerabilidades moderadas
  transitivas (`css-what`, `svgo` e `astro`), relacionadas ao build. Não usar
  `audit fix --force`; o risco permanece registrado.
- A verificação QA final de 2026-12-13 passou: `npm run verify:full` EXIT 0,
  26 páginas geradas, 26 HTML inspecionados, 23 arquivos de conteúdo e 19/19
  links externos HTTP 200. O Lighthouse móvel também passou nas rotas
  principais; os resultados são laboratoriais, não CWV de campo.
- A revisão visual manual, os testes com leitor de tela e a validação do tema
  escuro ainda não foram executados. Publicação, push e pós-deploy continuam
  pendentes.

Consulte `docs/VALIDACAO_FINAL.md` e `.opencode/prompts/gates.md` para o estado
temporal das verificações e aprovações.
