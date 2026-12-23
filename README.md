# Jonathan Martins — Portfólio V2

Portfólio profissional de Jonathan Martins, com geração estática em Astro, ilhas React para interações específicas, TypeScript e Tailwind CSS 4 compilado no build.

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

`preview.html` é um snapshot estático da home. Para o estado atual do projeto, use `npm run dev` ou o site publicado em `https://jonathancosta.github.io`.

## Requisitos

- Node.js 22.24.0 ou superior.
- npm 10 ou superior.

O arquivo `.nvmrc` registra a versão de referência do Node.

## Executar localmente

```bash
npm install
npm run dev
```

Acesse o endereço local informado pelo Astro no terminal. O `package-lock.json` é versionado; mantenha-o para builds reprodutíveis.

## Validar e gerar a versão estática

```bash
npm run check          # tipos e diagnósticos do Astro
npm run build          # gera dist/
npm run preview        # prévia do build
npm run verify         # check + build + conteúdo + dist
npm run verify:links   # apenas links externos (precisa de rede)
npm run verify:full    # verify + links externos
```

O conteúdo de produção é gerado em `dist/`. Os scripts de verificação ficam em `scripts/` e não têm dependências externas; veja `scripts/README.md`.

## Estrutura

```text
src/
├── components/          # Componentes Astro reutilizáveis
│   └── react/           # Interações React hidratadas sob demanda
├── data/                # Perfil, trajetória, cursos e catálogo de projetos
├── layouts/             # Layout base, SEO e metadados
├── pages/               # Início, sobre, catálogo e páginas de cases
└── styles/              # Design tokens e estilos globais
public/
├── projetos/            # Imagens WebP dos 23 projetos
└── ...                  # Favicon, Open Graph, robots e llms.txt
scripts/                 # Ferramentas de verificação
.github/workflows/       # Verificação, build e deploy
```

## Conteúdo preparado

- Página inicial com posicionamento, especialidades, experiência, laboratório, competências, processo e contato.
- Catálogo de projetos com filtros por categoria e busca por texto/tecnologia.
- Página individual para cada estudo de caso.
- Página Sobre com visão de trabalho, experiência profissional, formação e cursos.
- Imagem própria para cada um dos 23 projetos, entre capturas reais de aplicações públicas e ilustrações conceituais.
- Tema claro, escuro e sistema.
- Navegação móvel acessível.
- Metadados SEO, Open Graph, canonical e dados estruturados (`Person`, `WebSite`, `BreadcrumbList`, `CreativeWork` e `ProfilePage`).
- Sitemap, `robots.txt`, `llms.txt` e página 404.
- Workflow de deploy para GitHub Pages.

## Onde editar o conteúdo

- Perfil, URL, contato, trajetória e cursos: `src/data/site.ts`.
- Projetos e respectivos estudos de caso: `src/data/projects.ts`.
- Imagens dos cards: `public/projetos/<slug>.webp`, referenciadas em `src/data/projects.ts`.
- Página inicial: `src/pages/index.astro`.
- Página Sobre: `src/pages/sobre.astro`.
- Identidade e layout: `src/styles/global.css`.

## Modelo de dados

O conteúdo é tipado e centralizado:

- `src/data/site.ts` — nome, título, URL, contato, GitHub, 99Freelas, formação e período, ano inicial, localização, `career` (trajetória profissional) e `courseGroups` (27 cursos agrupados por área).
- `src/data/projects.ts` — interface `Project` e catálogo de estudos de caso, com links públicos e imagem de card por projeto.

Regras:

- Toda página consome os dados; não duplique texto em `.astro`.
- `slug` é URL pública: alterar exige redirect/justificativa.
- `category` e `kind` devem ser coerentes editorialmente; essa relação não é uma garantia automática completa do script.
- `npm run verify:content` falha se um campo da interface não for consumido, se houver slug duplicado/fora do padrão ou placeholder proibido.

## Configuração de contato

O e-mail público confirmado é `jonathan-m.costa@hotmail.com` e já é o padrão em `src/data/site.ts`. Para sobrescrever sem alterar o código, use `.env`:

```bash
PUBLIC_CONTACT_EMAIL=outro-endereco@dominio.com
```

No deploy, a variável de repositório `PUBLIC_CONTACT_EMAIL` (**Settings → Secrets and variables → Actions → Variables**) tem precedência. Se ela não existir, o build usa o endereço confirmado. Não inclua credenciais ou segredos no frontend.

`PUBLIC_CONTACT_EMAIL` é opcional e possui fallback para o endereço confirmado. `DEV_ALLOWED_HOSTS` também é opcional e aceita uma lista separada por vírgulas para desenvolvimento local; não contém hosts reais por padrão.

## GitHub Pages

O repositório de publicação é `JonathanCosta/jonathancosta.github.io`, e o endereço configurado é `https://jonathancosta.github.io`.

O workflow publica o conteúdo de `dist/` a cada push na branch `main`. A origem do Pages está configurada como **GitHub Actions** em Settings → Pages. No CI, a instalação usa `npm ci` e a validação usa `npm run verify`.

Não altere os repositórios nem os caminhos dos demais projetos publicados no GitHub Pages, como `lista-compras`.

## Limites conhecidos

- O catálogo publica 23 projetos. Cases profissionais são anonimizados quando necessário; o case Marlon Abboud tem cliente e domínios públicos autorizados, e os indicadores de resultado são informados pelo cliente.
- Os links de cursos da Udemy podem retornar 403 para verificadores automáticos por bloqueio de bots, embora funcionem no navegador.
- `npm audit` registra vulnerabilidades transitivas de build (`astro` → `svgo` → `css-select` → `css-what`/`domutils`). Não use `npm audit fix --force`: isso rebaixaria o Astro. A correção depende da atualização upstream.
- Google Fonts é o único recurso de terceiro carregado; não há analytics nem rastreadores. PWA não foi adotada como recurso do portfólio.
- A revisão manual com leitor de tela e a validação do tema escuro ainda não foram executadas.
