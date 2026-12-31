/**
 * Catálogo editorial factual do portfólio de Jonathan Martins.
 *
 * Projetos publicados não contêm métricas pendentes nem afirmações aguardando
 * validação. Cases profissionais são anonimizados quando necessário.
 */

export type ProjectCategory = 'profissional' | 'pwa' | 'educativo' | 'experimental';

export type ProjectKind =
  | 'Case profissional'
  | 'Projeto autoral'
  | 'Iniciativa técnica';

export type ProjectStatus =
  | 'publicado'
  | 'em-desenvolvimento'
  | 'estudo-tecnico'
  | 'a-documentar';

export type PublicationStatus =
  | 'publicado'
  | 'validacao-pendente'
  | 'rascunho';

export type ProjectVisual = 'flow' | 'list' | 'wardrobe' | 'calendar' | 'alphabet' | 'space' | 'ecosystem';

export interface ProjectMetric {
  label: string;
  before: string;
  after: string;
  note?: string;
  requiresValidation?: boolean;
}

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  name: string;
  eyebrow: string;
  category: ProjectCategory;
  categoryLabel: string;
  kind: ProjectKind;
  summary: string;
  context: string;
  challenge: string;
  approach: string;
  decisions: string[];
  role: string;
  technologies: string[];
  demo?: string;
  repository?: string;
  /** Links públicos adicionais do case, exibidos no sidebar da página individual. */
  links?: Array<{ label: string; url: string }>;
  /** Imagem representativa do card; quando ausente, usa-se o visual esquemático. */
  image?: ProjectImage;
  featured: boolean;
  visual: ProjectVisual;
  disclosure: string;
  status?: ProjectStatus;
  publicationStatus?: PublicationStatus;
  services?: string[];
  results?: string[];
  metrics?: ProjectMetric[];
  validationRequired?: string[];
}

// Imagem de card por projeto. Assets otimizados em public/projetos/<slug>.webp;
// quando não houver imagem, o card recai no visual esquemático existente.
const projectImages: Record<string, ProjectImage> = {
  'integracao-ecommerce-erp': { src: '/projetos/integracao-ecommerce-erp.webp', alt: 'Ilustração conceitual de integração entre loja virtual, fila de eventos e ERP.' },
  'marlon-abboud-ecossistema-fitness': { src: '/projetos/marlon-abboud-ecossistema-fitness.webp', alt: 'Captura da página inicial do site Marlon Abboud Consultoria Fitness.' },
  'smartcheck-lista-de-compras': { src: '/projetos/smartcheck-lista-de-compras.webp', alt: 'Captura do aplicativo mercadinho com as categorias da lista de compras.' },
  'veste-look-do-dia': { src: '/projetos/veste-look-do-dia.webp', alt: 'Ilustração conceitual de guarda-roupa digital com peças, cores e montagem de look.' },
  'mare-acompanhamento-pessoal': { src: '/projetos/mare-acompanhamento-pessoal.webp', alt: 'Captura do aplicativo Maré com o calendário do ciclo e o resumo do dia.' },
  'aventura-do-alfabeto': { src: '/projetos/aventura-do-alfabeto.webp', alt: 'Captura do jogo Aventura do Alfabeto na fase de encontrar a letra N.' },
  'exploradores-do-espaco': { src: '/projetos/exploradores-do-espaco.webp', alt: 'Captura da tela inicial do Exploradores do Espaço com o Sistema Solar.' },
  'plataforma-saas-ecommerce': { src: '/projetos/plataforma-saas-ecommerce.webp', alt: 'Ilustração conceitual de arquitetura SaaS multi-tenant com catálogo, busca e serviços.' },
  'otimizacao-performance-mysql': { src: '/projetos/otimizacao-performance-mysql.webp', alt: 'Ilustração conceitual de análise de consulta SQL com EXPLAIN e índices.' },
  'integracoes-marketplaces': { src: '/projetos/integracoes-marketplaces.webp', alt: 'Ilustração conceitual de integração entre marketplaces, hub, ERP e catálogo.' },
  'integracoes-logistica-e-frete': { src: '/projetos/integracoes-logistica-e-frete.webp', alt: 'Ilustração conceitual do fluxo de cotação, embalagem e expedição logística.' },
  'integracao-pagamentos': { src: '/projetos/integracao-pagamentos.webp', alt: 'Ilustração conceitual do fluxo de checkout, gateway e confirmação de pagamento.' },
  'infraestrutura-saas-aws-docker': { src: '/projetos/infraestrutura-saas-aws-docker.webp', alt: 'Ilustração conceitual de infraestrutura AWS com containers, banco, cache e mensageria.' },
  'seguranca-aplicacoes-cloudflare': { src: '/projetos/seguranca-aplicacoes-cloudflare.webp', alt: 'Ilustração conceitual de proteção de aplicação web com WAF, rate limit e monitoramento.' },
  'hookrunner-woocommerce-webhooks': { src: '/projetos/hookrunner-woocommerce-webhooks.webp', alt: 'Ilustração conceitual do ciclo de webhooks com Action Scheduler, fila, retentativa e logs.' },
  'controle-de-validade': { src: '/projetos/controle-de-validade.webp', alt: 'Captura do relatório do Controle de Validade com produtos e status de vencimento.' },
  'tabelamedidas-php': { src: '/projetos/tabelamedidas-php.webp', alt: 'Ilustração conceitual de gestão de solicitações, peças e medidas de um atelier.' },
  'migracao-magento-openmage': { src: '/projetos/migracao-magento-openmage.webp', alt: 'Ilustração conceitual de migração de ambiente de e-commerce entre origem e destino.' },
  'operacao-shopify-omie-frenet': { src: '/projetos/operacao-shopify-omie-frenet.webp', alt: 'Ilustração conceitual de operação integrada entre loja, ERP, logística e pagamentos.' },
  'enriquecimento-catalogo-gemini': { src: '/projetos/enriquecimento-catalogo-gemini.webp', alt: 'Ilustração conceitual de enriquecimento de catálogo com IA multimodal e saída estruturada.' },
  'orquestracao-cron-jobs': { src: '/projetos/orquestracao-cron-jobs.webp', alt: 'Ilustração conceitual de agendamento Cron com fila de jobs e workers assíncronos.' },
  'friccao': { src: '/projetos/friccao.webp', alt: 'Ilustração conceitual de dashboard financeiro local-first com gráficos, lançamentos e sincronização.' },
  'desborocoxando': { src: '/projetos/desborocoxando.webp', alt: 'Captura do Desborocoxando com o painel diário de acompanhamento.' },
};

export const projects: Project[] = ([
  {
    slug: 'integracao-ecommerce-erp', name: 'Integração entre e-commerce e ERP', eyebrow: 'Arquitetura de integração',
    category: 'profissional', categoryLabel: 'E-commerce / ERP', kind: 'Case profissional',
    summary: 'Arquitetura de integração entre loja virtual, ERP e processos operacionais, com implementação, manutenção e evolução de fluxos comerciais.', context: 'Operações de comércio eletrônico dependem da troca de produtos, pedidos, estoque e eventos entre sistemas.', challenge: 'Conectar os fluxos comerciais com consistência e rastreabilidade, sem expor clientes ou ambientes proprietários.',
    approach: 'Análise e arquitetura, implementação individual e em equipe, manutenção e evolução de integrações.',
    decisions: [
      'Separar os fluxos de produtos, pedidos, estoque, clientes, endereços, tabelas de preço e taxas.',
      'Registrar eventos para apoiar rastreabilidade e liberação comercial.',
      'Tratar integrações REST e webhooks conforme o sistema envolvido.',
    ],
    role: 'Atuação em análise, arquitetura, implementação individual e em equipe, manutenção e evolução.',
    technologies: ['PHP', 'MySQL', 'REST', 'Webhooks', 'Linux', 'Nginx'],
    featured: true, visual: 'flow',
    disclosure: 'Case profissional anonimizado; implantado em produção, sem nomes, volumes ou detalhes proprietários.',
    status: 'publicado', publicationStatus: 'publicado',
  },
  {
    slug: 'marlon-abboud-ecossistema-fitness', name: 'Marlon Abboud — Ecossistema Digital Fitness', eyebrow: 'Consultoria fitness / SaaS',
    category: 'profissional', categoryLabel: 'Fitness / E-commerce / SaaS', kind: 'Case profissional',
    summary: 'Ecossistema digital para consultoria fitness, iniciado em 2018: gestão de alunos e treinos, comercialização de planos e estrutura replicável para outros profissionais.', context: 'Projeto iniciado em 2018 para uma consultoria fitness que precisava reunir gestão de alunos, treinos, vencimentos, agendamentos e pagamentos, além de comercializar planos e replicar a solução para outros personal trainers.', challenge: 'Transformar o Magento/OpenMage em uma aplicação de gestão especializada, integrando plataforma principal, landing pages comerciais e ambiente de revenda sob infraestrutura AWS.',
    approach: 'Customização profunda do Magento/OpenMage, integrações de pagamento com PagBank e Wirecard, landing pages por plano e administração da infraestrutura AWS, com participação integral desde o levantamento de requisitos.',
    decisions: [
      'Adaptar o Magento/OpenMage à gestão de alunos, treinos, vencimentos e agendamentos, além dos fluxos de e-commerce.',
      'Vincular cada landing page de plano a um produto cadastrado na plataforma central.',
      'Integrar PagBank e Wirecard, incluindo recorrência em parte da operação.',
      'Estruturar uma solução replicável e comercializável para outros profissionais de educação física.',
      'Implantar e administrar os servidores na AWS.',
    ],
    role: 'Responsabilidade integral pelo projeto: levantamento de requisitos, escolha tecnológica, arquitetura, infraestrutura, implementação, integrações e evolução.',
    technologies: ['Magento', 'OpenMage', 'AWS', 'PagBank', 'Wirecard', 'E-commerce', 'SaaS'],
    demo: 'https://www.marlonabboud.com.br/',
    links: [
      { label: 'Planos e comercialização', url: 'https://planos.marlonabboud.com.br/' },
      { label: 'Plataforma Fitness Online', url: 'https://fitnessonline.marlonabboud.com.br/' },
    ],
    featured: false, visual: 'ecosystem',
    disclosure: 'Case profissional com cliente e domínios públicos autorizados; indicadores de resultado informados pelo cliente. Sem credenciais, dados de alunos ou detalhes internos de infraestrutura.',
    status: 'publicado', publicationStatus: 'publicado',
    results: [
      'A plataforma sustentou a operação comercial e de consultoria do cliente.',
      'Indicadores informados pelo cliente: mais de 1.600 vendas e uma biblioteca com centenas de exercícios e vídeos demonstrativos.',
    ],
  },
  {
    slug: 'smartcheck-lista-de-compras', name: 'mercadinho', eyebrow: 'PWA / Lista de compras',
    category: 'pwa', categoryLabel: 'PWA / Offline-first', kind: 'Projeto autoral',
    summary: 'Aplicação instalável para organizar compras por categorias, calcular totais e manter listas no dispositivo.', context: 'Uma lista de compras precisa continuar útil sem conexão e permitir compartilhar seu conteúdo.', challenge: 'PWA com persistência local e compartilhamento textual por Web Share ou Clipboard.',
    approach: 'Organização por categorias, totais, modos de uso, backup e Service Worker.',
    decisions: [
      'Persistir dados com IndexedDB via Dexie.',
      'Manter os fluxos principais no navegador.',
      'Compartilhar texto por Web Share ou Clipboard, sem sincronização entre usuários.',
    ],
    role: 'Projeto autoral: concepção, desenvolvimento e evolução.',
    technologies: ['Vue 3', 'Vite', 'PWA', 'IndexedDB', 'Dexie', 'Service Worker', 'Playwright'],
    demo: 'https://jonathancosta.github.io/lista-compras/',
    repository: 'https://github.com/JonathanCosta/lista-compras',
    featured: true, visual: 'list',
    disclosure: 'Projeto autoral com demo e repositório públicos; três cenários Playwright estão no repositório.',
    status: 'publicado', publicationStatus: 'publicado',
  },
  {
    slug: 'veste-look-do-dia', name: 'Veste — Look do Dia', eyebrow: 'PWA / Guarda-roupa',
    category: 'pwa', categoryLabel: 'PWA / Local-first', kind: 'Projeto autoral',
    summary: 'Guarda-roupa virtual para organizar peças, montar looks e registrar o uso no calendário.', context: 'Organizar peças e imagens sem exigir conta em nuvem, mantendo os dados no dispositivo.', challenge: 'Persistência local, processamento de imagens no navegador e backup em ZIP com dados e imagens.',
    approach: 'Peças, looks, calendário, backup local e tratamento de imagens no cliente.',
    decisions: [
      'Usar IndexedDB via Dexie.',
      'Processar imagens localmente, incluindo Canvas/WebP.',
      'Permitir backup e restauração dos dados.',
    ],
    role: 'Projeto autoral: concepção, desenvolvimento e evolução.',
    technologies: ['Vue 3', 'JavaScript', 'Vite', 'Dexie', 'IndexedDB', 'PWA'],
    demo: 'https://jonathancosta.github.io/veste/',
    repository: 'https://github.com/JonathanCosta/veste',
    featured: true, visual: 'wardrobe',
    disclosure: 'Projeto autoral com demo e repositório públicos; testes unitários e E2E estão presentes no repositório.',
    status: 'publicado', publicationStatus: 'publicado',
  },
  {
    slug: 'mare-acompanhamento-pessoal', name: 'Maré — Acompanhamento Pessoal', eyebrow: 'PWA / Registros locais',
    category: 'pwa', categoryLabel: 'PWA / Acompanhamento', kind: 'Projeto autoral',
    summary: 'Aplicação de acompanhamento pessoal com registros históricos, calendário, gráficos e backup local.', context: 'Manter o histórico sob controle do usuário, sem exigir cadastro em nuvem para os fluxos locais.', challenge: 'Interface local-first com IndexedDB, backup JSON e recursos de calendário e gráficos.',
    approach: 'Persistência local e exportação manual; há um Worker/Cloudflare D1 separado para inscrições e notificações push opcionais.',
    decisions: [
      'Separar histórico local do serviço remoto opcional.',
      'Usar backup JSON para exportação e restauração.',
      'Manter a descrição do serviço remoto sem prometer privacidade absoluta.',
    ],
    role: 'Projeto autoral: concepção e desenvolvimento.',
    technologies: ['Vue 3', 'Dexie', 'IndexedDB', 'PWA', 'Calendário', 'Gráficos'],
    demo: 'https://jonathancosta.github.io/mare-app/',
    repository: 'https://github.com/JonathanCosta/mare-app',
    featured: true, visual: 'calendar',
    disclosure: 'Projeto autoral com demo e repositório públicos; testes estão presentes no repositório.',
    status: 'publicado', publicationStatus: 'publicado',
  },
  {
    slug: 'aventura-do-alfabeto', name: 'Aventura do Alfabeto', eyebrow: 'Educativo / Áudio',
    category: 'educativo', categoryLabel: 'Educativo / Áudio', kind: 'Projeto autoral',
    summary: 'Jogo educativo interativo com quatro fases, reconhecimento de letras, áudio e progresso local.', context: 'Combinar interação e feedback sonoro em uma experiência leve para dispositivos móveis.', challenge: 'Uso de Web Speech e Web Audio, progresso em localStorage e cache por Service Worker.',
    approach: 'Quatro fases, narração, efeitos sonoros, progresso local e PWA.',
    decisions: [
      'Usar APIs nativas de voz e áudio.',
      'Persistir o progresso localmente.',
      'Disponibilizar implementação de cache offline, sem tratar isso como garantia validada.',
    ],
    role: 'Projeto autoral completo.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Web Speech API', 'Web Audio API', 'PWA'],
    demo: 'https://jonathancosta.github.io/aventura-do-alfabeto/',
    repository: 'https://github.com/JonathanCosta/aventura-do-alfabeto',
    featured: false, visual: 'alphabet',
    disclosure: 'Projeto autoral com demo e repositório públicos; offline é uma implementação, não uma garantia validada nesta auditoria.',
    status: 'publicado', publicationStatus: 'publicado',
  },
  {
    slug: 'exploradores-do-espaco', name: 'Exploradores do Espaço', eyebrow: 'Educativo / Quizzes',
    category: 'educativo', categoryLabel: 'Educativo / Gamificação', kind: 'Projeto autoral',
    summary: 'Aplicação educativa sobre o Sistema Solar, com aprendizagem, quizzes, narração e efeitos sonoros.', context: 'Apresentar conteúdos interativos em uma aplicação responsiva.', challenge: 'Módulos estáticos com Web Speech, efeitos de áudio e PWA.',
    approach: 'Aprendizagem, quizzes, narração e efeitos sonoros.',
    decisions: [
      'Organizar o conteúdo em módulos.',
      'Usar Web Speech API para narração.',
      'Manter PWA sem garantir offline sob subpaths.',
    ],
    role: 'Projeto autoral completo.',
    technologies: ['HTML5', 'JavaScript', 'Tailwind CSS', 'Web Speech API', 'Service Worker', 'PWA'],
    demo: 'https://jonathancosta.github.io/Exploradores-do-Espa-o/',
    repository: 'https://github.com/JonathanCosta/Exploradores-do-Espa-o',
    featured: false, visual: 'space',
    disclosure: 'Projeto autoral com demo e repositório públicos; não é feita garantia de funcionamento offline sob subpath.',
    status: 'publicado', publicationStatus: 'publicado',
  },
  {
    slug: 'plataforma-saas-ecommerce', name: 'Plataforma SaaS de e-commerce', eyebrow: 'NOX Commerce / NOX B2B',
    category: 'profissional', categoryLabel: 'SaaS / E-commerce B2B e B2C', kind: 'Case profissional',
    summary: 'Desenvolvimento e evolução de plataforma SaaS de e-commerce com arquitetura PHP MVC, multi-tenant e serviços de apoio.', context: 'Atender operações distintas mantendo isolamento por loja e integração com catálogo, busca e gestão.', challenge: 'Atuação individual e em equipe em arquitetura, desenvolvimento, manutenção e evolução.',
    approach: 'PHP MVC, multi-tenant, mensageria, cache, busca e APIs.',
    decisions: [
      'Usar RabbitMQ para processamento assíncrono.',
      'Usar Redis em cache e operação.',
      'Integrar Algolia para busca de produtos.',
    ],
    role: 'Atuação individual e em equipe, com manutenção e evolução da plataforma.',
    technologies: ['PHP MVC', 'Multi-tenant', 'RabbitMQ', 'Redis', 'Algolia', 'MySQL', 'APIs', 'JavaScript', 'Docker', 'fail2ban', 'Nginx'],
    featured: false, visual: 'flow',
    disclosure: 'Case profissional com nome e arquitetura autorizados; sem clientes finais ou dados internos.',
    status: 'publicado', publicationStatus: 'publicado',
  },
  {
    slug: 'otimizacao-performance-mysql', name: 'Otimização de consultas MySQL', eyebrow: 'Estudo técnico / SQL',
    category: 'profissional', categoryLabel: 'Banco de dados / Performance', kind: 'Iniciativa técnica',
    summary: 'Estudo técnico sobre diagnóstico e otimização de consultas MySQL.', context: 'Localizar gargalos sem alterar a semântica dos resultados.', challenge: 'Diagnóstico, alterações individuais em consultas e índices e medições antes/depois, sem divulgar números.',
    approach: 'Análise de planos, seletividade e índices em condições equivalentes.',
    decisions: [
      'Usar EXPLAIN para analisar planos de execução.',
      'Comparar medições antes e depois sem publicar métricas numéricas.',
      'Verificar consistência dos resultados.',
    ],
    role: 'Diagnóstico e alterações individuais em consultas e índices.',
    technologies: ['MySQL', 'SQL', 'EXPLAIN', 'Índices'],
    featured: false, visual: 'flow',
    disclosure: 'Iniciativa técnica apresentada como estudo técnico; sem métricas numéricas ou dados internos.',
    status: 'estudo-tecnico', publicationStatus: 'publicado',
  },
  {
    slug: 'integracoes-marketplaces', name: 'Integrações com marketplaces', eyebrow: 'Marketplaces / Hubs',
    category: 'profissional', categoryLabel: 'Marketplaces / ERP', kind: 'Case profissional',
    summary: 'Integrações profissionais com Amazon FBA, Mercado Livre, Shopee, hubs e ERP para catálogo e pedidos.', context: 'Alinhar estruturas, estados e regras diferentes entre canais e sistemas.', challenge: 'Implementação individual e em equipe, manutenção, diagnóstico e validação com marketplaces.',
    approach: 'Catálogo, anúncios e pedidos conectados a hubs e ERP.',
    decisions: [
      'Mapear entidades e estados entre canal, hub e ERP.',
      'Tratar regras de catálogo e pedidos por canal.',
      'Validar os fluxos com os marketplaces.',
    ],
    role: 'Implementação individual e em equipe, manutenção e diagnóstico.',
    technologies: ['Amazon FBA', 'Mercado Livre', 'Shopee', 'Hubs', 'ERP', 'APIs REST'],
    featured: false, visual: 'flow',
    disclosure: 'Case profissional anonimizado, sem clientes, volumes ou detalhes proprietários.',
    status: 'publicado', publicationStatus: 'publicado',
  },
  {
    slug: 'integracoes-logistica-e-frete', name: 'Integrações logísticas e cálculo de frete', eyebrow: 'Logística / Checkout',
    category: 'profissional', categoryLabel: 'Logística / E-commerce', kind: 'Case profissional',
    summary: 'Integrações logísticas para Correios e Melhor Envio, com cubagem, embalagens, checkout e expedição.', context: 'Calcular opções de entrega com dados consistentes de produtos e embalagens.', challenge: 'Implementação individual e em equipe, manutenção e diagnóstico de fluxos logísticos.',
    approach: 'Regras de cubagem e embalagens conectadas ao checkout e à expedição.',
    decisions: [
      'Considerar peso, dimensões, cubagem e embalagem.',
      'Integrar APIs REST de serviços logísticos.',
      'Separar cotação, checkout e expedição.',
    ],
    role: 'Implementação individual e em equipe, manutenção e diagnóstico.',
    technologies: ['PHP', 'APIs REST', 'Correios', 'Melhor Envio', 'Cubagem', 'Embalagens'],
    featured: false, visual: 'flow',
    disclosure: 'Case profissional anonimizado, sem clientes ou volumes.',
    status: 'publicado', publicationStatus: 'publicado',
  },
  {
    slug: 'integracao-pagamentos', name: 'Integração de pagamentos', eyebrow: 'Gateway / Checkout',
    category: 'profissional', categoryLabel: 'Pagamentos / E-commerce', kind: 'Case profissional',
    summary: 'Integrações de pagamentos para checkout, PIX, cartões, tokenização e confirmação de transações.', context: 'Conectar checkout e gateways preservando estados coerentes do pedido.', challenge: 'Criação e melhoria de fluxos, manutenção e diagnóstico, individualmente e em equipe.',
    approach: 'Integrações com Rede/eRede, Cielo, Pagar.me, Mercado Pago e Netcred; 3DS em popup/lightbox implementado e concluído.',
    decisions: [
      'Tratar respostas e estados de transação explicitamente.',
      'Separar credenciais da aplicação.',
      'Integrar PIX, cartão e tokenização conforme o provedor.',
    ],
    role: 'Atuação individual e em equipe na criação, melhoria, manutenção e diagnóstico de fluxos.',
    technologies: ['PHP', 'Rede/eRede', 'Cielo', 'Pagar.me', 'Mercado Pago', 'Netcred', 'PIX', 'Cartão', 'Tokenização'],
    featured: false, visual: 'flow',
    disclosure: 'Case profissional anonimizado; não expõe credenciais, transações ou identificadores.',
    status: 'publicado', publicationStatus: 'publicado',
  },
  {
    slug: 'infraestrutura-saas-aws-docker', name: 'Infraestrutura e sustentação de plataforma SaaS', eyebrow: 'DevOps / Linux / AWS',
    category: 'profissional', categoryLabel: 'Infraestrutura / Cloud', kind: 'Case profissional',
    summary: 'Configuração, diagnóstico e sustentação de ambientes Linux e AWS para aplicações comerciais.', context: 'Sustentar aplicações, bancos, cache e mensageria em ambientes compartilhados.', challenge: 'Configuração individual e em equipe, diagnóstico de recursos e sustentação de ambientes.',
    approach: 'Administração direta de EC2/RDS e sustentação de aplicações em AWS compartilhada pela equipe.',
    decisions: [
      'Usar Docker/Compose e serviços Linux na operação.',
      'Diagnosticar recursos, processos e serviços.',
      'Manter credenciais fora do código versionado.',
    ],
    role: 'Configuração individual e em equipe, diagnóstico de recursos e sustentação de ambientes.',
    technologies: ['Linux', 'Ubuntu', 'Nginx', 'Apache', 'PHP-FPM', 'Docker', 'Docker Compose', 'Supervisord', 'Redis', 'RabbitMQ', 'Fail2ban', 'MySQL', 'SSH', 'UpCloud', 'S3'],
    featured: false, visual: 'flow',
    disclosure: 'Case profissional.',
    status: 'publicado', publicationStatus: 'publicado',
  },
  {
    slug: 'seguranca-aplicacoes-cloudflare', name: 'Proteção de aplicações com Cloudflare', eyebrow: 'Segurança / WAF',
    category: 'profissional', categoryLabel: 'Segurança / Aplicações web', kind: 'Case profissional',
    summary: 'Configuração e manutenção de proteção de aplicações web com WAF, Rate Limiting e Turnstile.', context: 'Proteger endpoints sem bloquear usuários e integrações legítimas.', challenge: 'Configuração individual e em equipe, análise e manutenção em produção.',
    approach: 'Ajuste de regras e leitura de logs sem expor configurações sensíveis.',
    decisions: [
      'Avaliar WAF e Rate Limiting conforme o tráfego.',
      'Usar Turnstile quando necessário.',
      'Revisar comportamento após mudanças.',
    ],
    role: 'Configuração individual e em equipe, análise e manutenção em produção.',
    technologies: ['Cloudflare', 'WAF', 'Rate Limiting', 'Turnstile', 'Logs'],
    featured: false, visual: 'flow',
    disclosure: 'Case profissional anonimizado; sem regras específicas, IPs, domínios ou detalhes que reduzam a segurança.',
    status: 'publicado', publicationStatus: 'publicado',
  },
  {
    slug: 'hookrunner-woocommerce-webhooks', name: 'HookRunner — Webhooks assíncronos para WooCommerce', eyebrow: 'Plugin / Webhooks',
    category: 'experimental', categoryLabel: 'WooCommerce / Integrações', kind: 'Projeto autoral',
    summary: 'Plugin experimental para processar webhooks WooCommerce de forma assíncrona.', context: 'Webhooks precisam lidar com falhas e reenvios sem bloquear a requisição original.', challenge: 'Action Scheduler organiza a execução; retentativas e logs foram concluídos e testados com sucesso.',
    approach: 'Recursos concluídos: Action Scheduler, retentativas e logs.',
    decisions: [
      'Desacoplar o processamento da requisição original.',
      'Registrar o ciclo de vida dos eventos.',
      'Manter o projeto sem repositório público.',
    ],
    role: 'Projeto autoral experimental; não há repositório público.',
    technologies: ['PHP', 'WordPress', 'WooCommerce', 'Webhooks', 'MySQL', 'Action Scheduler'],
    featured: false, visual: 'flow',
    disclosure: 'Projeto autoral experimental sem repositório público; HPOS, ADRs, permissões e demais itens não são apresentados como entregas.',
    status: 'publicado', publicationStatus: 'publicado',
  },
  {
    slug: 'controle-de-validade', name: 'Controle de Validade', eyebrow: 'PWA / Offline-first',
    category: 'pwa', categoryLabel: 'PWA / Gestão local', kind: 'Projeto autoral',
    summary: 'PWA para registrar produtos e validades, ler EAN, consultar itens, gerar relatórios e manter dados localmente.', context: 'Registrar produtos rapidamente e consultar vencimentos sem depender de conexão constante.', challenge: 'Persistência IndexedDB, leitura de código, backup/restauração, relatórios e consulta externa opcional.',
    approach: 'O repositório auditado confirma Vite, TypeScript, PWA/offline, idb, ZXing, relatórios e testes presentes.',
    decisions: [
      'Manter registros no dispositivo.',
      'Permitir leitura EAN e backup/restauração.',
      'Tratar consulta externa como opcional e dependente de terceiros.',
    ],
    role: 'Projeto autoral em evolução: concepção, desenvolvimento e manutenção.',
    technologies: ['Vite', 'TypeScript', 'PWA', 'IndexedDB', 'idb', 'ZXing', 'Service Worker'],
    demo: 'https://jonathancosta.github.io/controle-validade/',
    repository: 'https://github.com/JonathanCosta/controle-validade',
    featured: true, visual: 'list',
    disclosure: 'Projeto autoral com demo e repositório públicos; a consulta externa depende de terceiros, sem garantia de disponibilidade.',
    status: 'publicado', publicationStatus: 'publicado',
  },
  {
    slug: 'tabelamedidas-php', name: 'TabelaMedidas', eyebrow: 'PHP / Aplicação sob encomenda',
    category: 'profissional', categoryLabel: 'PHP / Projeto sob encomenda', kind: 'Case profissional',
    summary: 'Aplicação PHP sob encomenda para um atelier controlar solicitações, peças, quantidades e medidas.', context: 'Apoiar o controle operacional de solicitações e medidas de um cliente.', challenge: 'Arquitetura modular com Composer, roteamento, sessão, validação, ORM e interface administrativa.',
    approach: 'Projeto usado em produção por um cliente e depois descontinuado por decisão do cliente.',
    decisions: [
      'Organizar o código com Composer e PSR-4.',
      'Usar FastRoute/PSR-15, Eloquent e Laminas SessionManager.',
      'Separar validação e apresentação com Respect Validation e Mustache/AdminLTE.',
    ],
    role: 'Projeto sob encomenda: desenvolvimento da aplicação e arquitetura modular.',
    technologies: ['PHP 8.1+', 'Composer', 'PSR-4', 'FastRoute', 'PSR-15', 'Eloquent', 'Laminas SessionManager', 'Respect Validation', 'Mustache', 'AdminLTE'],
    featured: false, visual: 'list',
    disclosure: 'Case profissional anonimizado e sem URL; código privado. Phinx foi apenas planejado.',
    status: 'publicado', publicationStatus: 'publicado',
  },
  {
    slug: 'migracao-magento-openmage', name: 'Migração Magento / OpenMage', eyebrow: 'E-commerce / Migração',
    category: 'profissional', categoryLabel: 'Magento / Modernização', kind: 'Case profissional',
    summary: 'Migração de ambiente Magento/OpenMage concluída em produção, com trabalho em equipe.', context: 'Compatibilizar aplicação, extensões, tema, banco, cache e busca na mudança de ambiente.', challenge: 'Infraestrutura e diagnóstico, compatibilidade funcional e coordenação das etapas com a equipe.',
    approach: 'Compatibilidade com PHP, MySQL, Redis, OpenSearch, Porto e Mirasvit.',
    decisions: [
      'Separar compatibilidade funcional de infraestrutura e dados.',
      'Avaliar tema e extensões no ambiente de destino.',
      'Validar a operação após a migração.',
    ],
    role: 'Trabalho em equipe com atuação em infraestrutura, diagnóstico e compatibilidade funcional; sem atribuir todas as etapas individualmente.',
    technologies: ['Magento', 'OpenMage', 'PHP', 'MySQL', 'Redis', 'OpenSearch', 'Porto', 'Mirasvit'],
    featured: false, visual: 'flow',
    disclosure: 'Case profissional anonimizado; migração concluída em produção.',
    status: 'publicado', publicationStatus: 'publicado',
  },
  {
    slug: 'operacao-shopify-omie-frenet', name: 'Operação integrada Shopify, Omie e Frenet', eyebrow: 'E-commerce / ERP / Logística',
    category: 'profissional', categoryLabel: 'Shopify / ERP / Logística', kind: 'Case profissional',
    summary: 'Diagnóstico e suporte de operação integrada entre Shopify, Omie, Frenet, pagamentos e APIs.', context: 'Investigar divergências de estado entre loja, ERP, logística e pagamento.', challenge: 'Implementação individual de correções e integrações, além de diagnóstico e suporte.',
    approach: 'Mapeamento de responsabilidades entre sistemas, sem afirmar atualização automática de entrega como implementada.',
    decisions: [
      'Separar emissão de etiqueta, despacho, rastreamento e entrega.',
      'Identificar a origem de cada estado.',
      'Implementar apenas correções e integrações confirmadas.',
    ],
    role: 'Diagnóstico, suporte e implementação individual de correções e integrações.',
    technologies: ['Shopify', 'Omie', 'Frenet', 'Pagamentos', 'APIs'],
    featured: false, visual: 'flow',
    disclosure: 'Case profissional.',
    status: 'publicado', publicationStatus: 'publicado',
  },
  {
    slug: 'enriquecimento-catalogo-gemini', name: 'Enriquecimento de catálogo com IA multimodal', eyebrow: 'IA aplicada / Catálogo',
    category: 'experimental', categoryLabel: 'IA aplicada / Iniciativa técnica', kind: 'Case profissional',
    summary: 'Integração funcional da API Gemini para gerar texto e imagem estruturados para catálogos de clientes.', context: 'Apoiar o cadastro de produtos com dados estruturados e verificáveis.', challenge: 'Prova de conceito conduzida até produção, com JSON validado e persistência no catálogo.',
    approach: 'A iniciativa pode usar a conta ou provedor de IA do cliente.',
    decisions: [
      'Processar texto e imagem como contexto.',
      'Validar JSON antes de persistir.',
      'Restringir o conteúdo às informações sustentadas pelas fontes.',
    ],
    role: 'Implementação individual e em equipe, da prova de conceito à produção.',
    technologies: ['PHP', 'Google Gemini API', 'JSON', 'APIs REST', 'Catálogo de produtos'],
    featured: false, visual: 'list',
    disclosure: 'Case profissional anonimizado vinculado à plataforma NOX.',
    status: 'publicado', publicationStatus: 'publicado',
  },
  {
    slug: 'orquestracao-cron-jobs', name: 'Orquestração de tarefas e processamento agendado', eyebrow: 'Backend / Jobs',
    category: 'experimental', categoryLabel: 'Arquitetura / Iniciativa técnica', kind: 'Iniciativa técnica',
    summary: 'Arquitetura de processamento com Cron separado dos jobs, workers e execução assíncrona.', context: 'Separar o agendamento da execução para organizar rotinas de aplicações.', challenge: 'Implementação individual de Cron separado, workers e processamento assíncrono.',
    approach: 'O case não afirma rastreio, retentativas, mecanismos de duplicidade ou produção.',
    decisions: [
      'Separar disparo e lógica dos jobs.',
      'Usar workers para processar tarefas assíncronas.',
      'Manter o escopo restrito às partes implementadas.',
    ],
    role: 'Implementação individual.',
    technologies: ['PHP', 'Infraestrutura', 'Cron', 'Jobs', 'Workers', 'Processamento assíncrono'],
    featured: false, visual: 'flow',
    disclosure: 'Case profissional anonimizado.',
    status: 'publicado', publicationStatus: 'publicado',
  },
  {
    slug: 'friccao', name: 'dimdim — Gestão Financeira Fricção Zero', eyebrow: 'Projeto autoral / Finanças',
    category: 'experimental', categoryLabel: 'Projeto autoral / Finanças', kind: 'Projeto autoral',
    summary: 'Desenvolvi um PWA local-first de finanças da casa, com dados em IndexedDB, sincronização multi-device via Google Sheets/Apps Script e acesso autenticado para agentes de IA.',
    context: 'Registrar e consultar as finanças da casa com os dados sob controle próprio, sem servidor dedicado, funcionando localmente e convergindo entre aparelhos, além de permitir que agentes de IA lancem e consultem informações de forma controlada.',
    challenge: 'Conciliei uso offline local-first com sincronização multi-device real, mantive o backend self-hosted em Google Sheets via Apps Script sem servidor próprio e expus endpoints para agentes de IA com autenticação, escopo, idempotência e auditoria, sem abrir mão de segurança e previsibilidade.',
    approach: 'Construí um PWA em Vue 3 e TypeScript com dados locais em Dexie/IndexedDB, sincronização push + pull contra Apps Script usando cursor de servidor, last-write-wins com versão, soft delete e lock no servidor. Sobre o mesmo backend, expus endpoints autenticados separados para escrita (criar lançamento) e leitura resumida (agregados semanais), com setup configurável na tela inicial para qualquer pessoa usar com a própria planilha.',
    decisions: [
      'Mantive os dados locais em IndexedDB via Dexie e sincronizei com Google Sheets via Apps Script, sem servidor próprio.',
      'Implementei sincronização multi-device com push + pull, cursor de servidor, last-write-wins com versão e soft delete propagando entre aparelhos.',
      'Usei categorias canônicas com IDs fixos e permiti categorias customizadas sincronizadas entre dispositivos.',
      'Expus escrita autenticada para agentes com chave separada por agente, guardada apenas como hash SHA-256 na planilha e escopo restrito a criar lançamento.',
      'Garanti idempotência com detecção de conflito, além de correção e cancelamento com histórico/auditoria.',
      'Ofereci leitura resumida aos agentes com agregados semanais (totais, comparação com semana anterior, por categoria e maiores gastos), em escopo separado do de escrita.',
      'Apliquei segurança e robustez: token por dispositivo com hash, escopo, expiração e revogação, contrato de erro único, lock no servidor para syncs simultâneos e neutralização de formula injection.',
    ],
    role: 'Fui responsável pela especificação, desenvolvimento assistido por agentes de IA, revisão de diff e validação ponta a ponta.',
    technologies: ['Vue 3', 'TypeScript', 'Vite', 'Tailwind CSS', 'Dexie', 'IndexedDB', 'ApexCharts', 'PWA', 'Google Apps Script', 'Google Sheets'],
    demo: 'https://jonathancosta.github.io/friccao-zero-financas/',
    repository: 'https://github.com/JonathanCosta/friccao-zero-financas',
    featured: true, visual: 'list',
    disclosure: 'Criei este projeto autoral com demo e repositório públicos; ele inclui 18 testes automatizados cobrindo contrato de erro, convergência entre dispositivos, soft delete, idempotência/conflito, categorias customizadas e resumo, além de validação real contra a planilha de produção. O desenvolvimento foi assistido por agentes de IA com especificação detalhada, revisão de diff e validação ponta a ponta por mim.',
    status: 'publicado', publicationStatus: 'publicado',
  },
  {
    slug: 'desborocoxando', name: 'Desborocoxando', eyebrow: 'Projeto autoral / Experimental',
    category: 'experimental', categoryLabel: 'Projeto autoral / Experimental', kind: 'Projeto autoral',
    summary: 'Aplicação para registros, dashboard, calendário, gráficos e backup.', context: 'Explorar uma aplicação web de organização de registros.', challenge: 'Interface React com dados estruturados, visualizações e recursos de backup.',
    approach: 'Recursos confirmados no repositório: registros, dashboard, calendário, gráficos e backup.',
    decisions: [
      'Usar Zod para validação de dados.',
      'Organizar os registros em calendário e gráficos.',
      'Disponibilizar backup dos dados.',
    ],
    role: 'Projeto autoral experimental: concepção e desenvolvimento.',
    technologies: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts', 'Zod', 'PWA'],
    demo: 'https://jonathancosta.github.io/desborocoxando/',
    repository: 'https://github.com/JonathanCosta/desborocoxando',
    featured: false, visual: 'list',
    disclosure: 'Projeto autoral experimental com demo e repositório públicos; o README não registra testes no HEAD auditado.',
    status: 'publicado', publicationStatus: 'publicado',
  },
] satisfies Project[]).map((project) => ({ ...project, image: projectImages[project.slug] }));

const hasUnresolvedValidation = (project: Project) =>
  (project.validationRequired?.length ?? 0) > 0 ||
  (project.metrics?.some((metric) => metric.requiresValidation === true) ?? false);

/** Apenas itens publicados e sem validação pendente entram nas páginas públicas. */
export const publishedProjects = projects.filter(
  (project) => project.publicationStatus === 'publicado' && !hasUnresolvedValidation(project),
);

/** Inventário futuro que ainda exigir confirmação editorial ou técnica. */
export const projectsPendingValidation = projects.filter(
  (project) => project.publicationStatus !== 'publicado' || hasUnresolvedValidation(project),
);

export const featuredProjects = publishedProjects.filter((project) => project.featured);

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
export const getPublishedProject = (slug: string) =>
  publishedProjects.find((project) => project.slug === slug);

// -----------------------------------------------------------------------------
// SERVIÇOS — agrupamento editorial recomendado para a página de serviços
// -----------------------------------------------------------------------------
export interface PortfolioService {
  slug: string;
  name: string;
  summary: string;
  offerings: string[];
  technologies: string[];
}

export const portfolioServices: PortfolioService[] = [
  {
    slug: 'software-saas',
    name: 'Desenvolvimento de software e plataformas SaaS',
    summary:
      'Desenvolvimento e evolução de aplicações comerciais, sistemas PHP, plataformas próprias e soluções B2B e B2C.',
    offerings: [
      'Desenvolvimento backend e funcionalidades sob medida.',
      'Arquitetura e evolução de sistemas existentes.',
      'Desenvolvimento de módulos e componentes para plataformas comerciais.',
      'Modelagem de dados e integração com serviços externos.',
    ],
    technologies: ['PHP', 'Laravel', 'Composer', 'MySQL', 'APIs REST', 'JavaScript'],
  },
  {
    slug: 'ecommerce',
    name: 'Desenvolvimento e sustentação de e-commerce',
    summary:
      'Customização, manutenção, migração e evolução de lojas virtuais e operações B2B e B2C.',
    offerings: [
      'Desenvolvimento e customização de plataformas de e-commerce.',
      'Manutenção e evolução de Magento, OpenMage e WooCommerce.',
      'Integração de checkout, pagamentos, logística e serviços externos.',
      'Análise de compatibilidade e apoio a migrações.',
    ],
    technologies: ['Magento', 'OpenMage', 'WooCommerce', 'WordPress', 'Shopify', 'PHP'],
  },
  {
    slug: 'integracoes-automacao',
    name: 'Integrações comerciais e automação',
    summary:
      'Conexão entre e-commerce, ERP, marketplaces, pagamentos, logística e serviços externos.',
    offerings: [
      'Desenvolvimento e manutenção de APIs e webhooks.',
      'Sincronização de produtos, pedidos e estoque.',
      'Filas, workers, retentativas e processamento assíncrono.',
      'Diagnóstico de divergências e rastreabilidade entre sistemas.',
    ],
    technologies: ['REST APIs', 'Webhooks', 'RabbitMQ', 'Redis', 'Action Scheduler', 'Omie'],
  },
  {
    slug: 'performance-banco',
    name: 'Performance, banco de dados e diagnóstico',
    summary:
      'Investigação de gargalos em aplicações e bancos de dados, priorizando causas e melhorias verificáveis.',
    offerings: [
      'Análise de consultas SQL e planos de execução.',
      'Revisão de índices, filtros e modelagem relacional.',
      'Diagnóstico de lentidão em aplicações PHP.',
      'Análise de logs, recursos e comportamento de serviços.',
    ],
    technologies: ['MySQL', 'MariaDB', 'SQL', 'EXPLAIN', 'Redis', 'PHP-FPM'],
  },
  {
    slug: 'infra-seguranca',
    name: 'Infraestrutura, sustentação e segurança',
    summary:
      'Configuração e diagnóstico de ambientes Linux, containers e serviços que sustentam aplicações web.',
    offerings: [
      'Configuração e diagnóstico de ambientes Linux e Docker.',
      'Análise de Nginx, Apache, PHP-FPM e serviços auxiliares.',
      'Avaliação de recursos, logs e disponibilidade operacional.',
      'Revisão de proteção de aplicações com WAF e controle de tráfego.',
    ],
    technologies: ['Linux', 'Docker', 'Nginx', 'Apache', 'AWS', 'Cloudflare'],
  },
  {
    slug: 'consultoria-sustentacao',
    name: 'Consultoria técnica e sustentação de sistemas',
    summary:
      'Apoio técnico para entender problemas, avaliar alternativas e planejar a evolução segura de aplicações existentes.',
    offerings: [
      'Diagnóstico técnico e levantamento de riscos.',
      'Análise de arquitetura e dependências.',
      'Revisão de código e planos de implementação.',
      'Planejamento de melhorias e manutenção de legado.',
    ],
    technologies: ['PHP', 'Git', 'Docker', 'MySQL', 'Linux', 'Testes automatizados'],
  },
];

// -----------------------------------------------------------------------------
// COMPETÊNCIAS — agrupamento editorial; validar nível de proficiência individual
// antes de exibir qualquer escala, selo de especialista ou tempo de experiência.
// -----------------------------------------------------------------------------
export interface SkillGroup {
  slug: string;
  name: string;
  description: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    slug: 'backend-plataformas',
    name: 'Backend e plataformas',
    description: 'Desenvolvimento de sistemas web, plataformas comerciais e componentes de backend.',
    skills: ['PHP', 'Laravel', 'Composer', 'Magento', 'OpenMage', 'WordPress', 'WooCommerce', 'Shopify', 'Arquitetura MVC própria', 'APIs REST', 'Webhooks'],
  },
  {
    slug: 'frontend-pwa',
    name: 'Frontend e aplicações web',
    description: 'Construção de interfaces, aplicações responsivas e experiências offline-first.',
    skills: ['JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'jQuery', 'Bootstrap', 'Vue 3', 'React', 'Vite', 'Tailwind CSS', 'PWA', 'Service Workers', 'IndexedDB', 'Dexie.js', 'idb'],
  },
  {
    slug: 'dados-performance',
    name: 'Banco de dados e performance',
    description: 'Modelagem relacional, análise de consultas e otimização de acesso aos dados.',
    skills: ['SQL', 'MySQL', 'MariaDB', 'EXPLAIN', 'Índices', 'Modelagem relacional', 'Otimização de consultas', 'Redis', 'Memcached'],
  },
  {
    slug: 'mensageria-integracoes',
    name: 'Integrações e processamento assíncrono',
    description: 'Comunicação entre aplicações, sincronização de dados e execução desacoplada de tarefas.',
    skills: ['REST APIs', 'Webhooks', 'RabbitMQ', 'Redis', 'Workers', 'Filas', 'Retry', 'Idempotência', 'Cron', 'Action Scheduler', 'Omie', 'Algolia', 'Rede/eRede', 'Correios', 'Melhor Envio', 'Amazon', 'Mercado Livre', 'Shopee'],
  },
  {
    slug: 'infra-devops-cloud',
    name: 'Infraestrutura, DevOps e cloud',
    description: 'Ambientes Linux, containers, servidores web e serviços de infraestrutura.',
    skills: ['Linux', 'Ubuntu', 'Docker', 'Docker Compose', 'Nginx', 'Apache', 'PHP-FPM', 'AWS EC2', 'AWS RDS', 'Supervisord', 'Certbot', 'Logrotate', 'Bash', 'Git', 'GitHub Actions'],
  },
  {
    slug: 'seguranca',
    name: 'Segurança de aplicações',
    description: 'Proteção de endpoints, controle de tráfego e revisão de exposição de ambientes.',
    skills: ['Cloudflare', 'Cloudflare WAF', 'Rate Limiting', 'Cloudflare Turnstile', 'Gestão de variáveis de ambiente', 'Análise de logs', 'Revisão de segurança'],
  },
  {
    slug: 'qualidade-engenharia',
    name: 'Qualidade e engenharia de software',
    description: 'Validação de comportamento, automação de testes e análise técnica de mudanças.',
    skills: ['Vitest', 'Playwright', 'GitHub Actions', 'Testes de integração', 'Testes ponta a ponta', 'Revisão de código', 'Pull Requests', 'Documentação técnica', 'Análise de requisitos'],
  },
  {
    slug: 'integracoes-ia',
    name: 'Integrações com IA',
    description: 'Uso de APIs de IA generativa em fluxos de aplicações e tratamento de dados estruturados.',
    skills: ['Google Gemini API', 'JSON estruturado', 'Integração de APIs', 'Contexto multimodal'],
  },
];
