// Perfil, trajetória e contato públicos. `email` usa PUBLIC_CONTACT_EMAIL como
// override, mas mantém o endereço confirmado pelo titular como padrão do build.
export const site = {
  name: 'Jonathan Martins',
  handle: '@JonathanCosta',
  title: 'Desenvolvimento de e-commerce, integrações e infraestrutura',
  description:
    'Desenvolvedor web com trajetória desde 2013. Desenvolvimento e sustentação de e-commerce, integrações entre sistemas e infraestrutura Linux.',
  url: 'https://jonathancosta.github.io',
  github: 'https://github.com/JonathanCosta',
  freelance: 'https://www.99freelas.com.br/user/jonathan-martins',
  email: import.meta.env.PUBLIC_CONTACT_EMAIL?.trim() || 'jonathan-m.costa@hotmail.com',
  role: 'Desenvolvedor Web e E-commerce',
  company: 'Nitro E-com',
  education: 'Análise e Desenvolvimento de Sistemas',
  educationPeriod: '2015–2017',
  experienceSince: 2013,
  location: 'Brasil',
} as const;

export interface CareerEntry {
  period: string;
  company: string;
  role: string;
  context?: string;
  summary: string;
  highlights: string[];
}

// Trajetória profissional confirmada pelo titular. A ordem é cronológica e as
// duas passagens pela Nitro E-com permanecem distintas.
export const career: CareerEntry[] = [
  {
    period: '2013–2019',
    company: 'NoxVox',
    role: 'Desenvolvimento web e web design',
    context: 'Empresa de tecnologia e desenvolvimento web.',
    summary:
      'Atuação no desenvolvimento de sites, web design e soluções voltadas ao comércio eletrônico, buscando otimizar a presença online de outras empresas. Foi também nesse período que tive meus primeiros contatos com criação e manutenção de infraestrutura.',
    highlights: [
      'Desenvolvimento de sites e web design.',
      'Soluções voltadas ao comércio eletrônico.',
      'Primeiros contatos com criação e manutenção de infraestrutura.',
    ],
  },
  {
    period: '2019–2021',
    company: 'Nitro E-com',
    role: 'Suporte e desenvolvimento de e-commerces',
    summary:
      'Atuação principalmente no suporte técnico de lojas virtuais, participando também do desenvolvimento e da configuração de novas lojas. Responsabilidade pela infraestrutura dos ambientes.',
    highlights: [
      'Suporte técnico de lojas virtuais como foco principal.',
      'Desenvolvimento de e-commerces e configuração de novas lojas.',
      'Atividades relacionadas à infraestrutura dos ambientes.',
    ],
  },
  {
    period: '2021',
    company: 'Total Metrica',
    role: 'Tech Leader',
    summary:
      'Responsável pela equipe de desenvolvimento, pelas integrações entre sistemas e pelas decisões técnicas relacionadas à arquitetura, criação de módulos e soluções, com foco na plataforma Magento. Também responsável pela infraestrutura.',
    highlights: [
      'Responsável pela equipe de desenvolvimento.',
      'Integrações entre sistemas.',
      'Participação nas decisões de arquitetura e tecnologia.',
      'Criação e desenvolvimento de módulos, com foco principal na plataforma Magento.',
      'Responsabilidade pela infraestrutura.',
    ],
  },
  {
    period: '2022–2026',
    company: 'Nitro E-com',
    role: 'Desenvolvimento, arquitetura, infraestrutura e segurança',
    summary:
      'Participação nas decisões de arquitetura e tecnologia, evolução e desenvolvimento da plataforma. Atuei na transformação da plataforma Nox em um SaaS multi-tenant, fazendo parte da equipe responsável por sua evolução. Também fui responsável pela infraestrutura, com atuação voltada à segurança dos ambientes.',
    highlights: [
      'Participação nas decisões de arquitetura e tecnologia.',
      'Evolução e desenvolvimento da plataforma.',
      'Transformação da plataforma Nox em SaaS multi-tenant, na equipe responsável por sua evolução.',
      'Responsabilidade pela infraestrutura, com atuação voltada à segurança dos ambientes.',
    ],
  },
];

export interface CourseGroup {
  name: string;
  courses: Array<{ title: string; url: string }>;
}

// Cursos de aperfeiçoamento realizados na Udemy, sem datas individuais
// confirmadas. Títulos e URLs são preservados conforme fornecidos pelo titular.
export const courseGroups: CourseGroup[] = [
  {
    name: 'Desenvolvimento web e WordPress',
    courses: [
      { title: 'Faça um Site Wordpress Com Elementor em 60 minutos', url: 'https://www.udemy.com/course/curso-de-wordpress-elementor/' },
      { title: 'Criar Tema para WordPress', url: 'https://www.udemy.com/course/criar-tema-para-wordpress/' },
      { title: 'Criando Páginas Web com o GitHub Pages', url: 'https://www.udemy.com/course/github-pages/' },
      { title: 'Criando sites estáticos com Jekyll', url: 'https://www.udemy.com/course/draft/1243098/' },
      { title: 'Template com Bootstrap', url: 'https://www.udemy.com/course/template-com-bootstrap/' },
      { title: 'Curso de Performance Web', url: 'https://www.udemy.com/course/draft/1325922/' },
    ],
  },
  {
    name: 'PHP, Composer, Magento e ferramentas',
    courses: [
      { title: 'Aprenda PHP na Prática', url: 'https://www.udemy.com/course/aprenda-php-na-pratica/' },
      { title: 'Ferramentas e dicas matadoras para o desenvolvimento Magento', url: 'https://www.udemy.com/course/ferramentas-e-dicas-para-magento/' },
      { title: 'Composer para iniciantes', url: 'https://www.udemy.com/course/draft/1334952/' },
      { title: 'Composer gerenciador de dependências para PHP', url: 'https://www.udemy.com/course/draft/1139504/' },
      { title: 'Domine o sublime text', url: 'https://www.udemy.com/course/draft/1502646/' },
    ],
  },
  {
    name: 'Infraestrutura, Linux e Docker',
    courses: [
      { title: 'MasterClass Docker para Devs', url: 'https://www.udemy.com/course/masterclass-docker-para-devs/' },
      { title: 'Docker fundamental - Aprenda a utilizar a ferramenta', url: 'https://www.udemy.com/course/docker-fundamental-aprenda-a-utilizar-a-ferramenta/' },
      { title: 'Firewall Linux com IPTables', url: 'https://www.udemy.com/course/firewall-linux-com-iptables/' },
      { title: 'Monitoramento de Servidores Linux', url: 'https://www.udemy.com/course/monitoramentolinux/' },
    ],
  },
  {
    name: 'Segurança, governança e LGPD',
    courses: [
      { title: 'Introdução à Segurança da Informação', url: 'https://www.udemy.com/course/introducao-a-seguranca-da-informacao/' },
      { title: 'Hackeando sua primeira máquina', url: 'https://www.udemy.com/course/draft/2936566/' },
      { title: 'Breve Introdução aos Exploits para Hackers e Pentest', url: 'https://www.udemy.com/course/draft/2322822/' },
      { title: 'LGPD - Lei geral de proteção de dados para leigos', url: 'https://www.udemy.com/course/lgpd-lei-geral-de-protecao-de-dados-para-leigos/' },
      { title: 'APRENDA GRATUITAMENTE: Governança de TI', url: 'https://www.udemy.com/course/govstorming-governanca-de-ti-com-cobit/' },
    ],
  },
  {
    name: 'Git, GitHub e colaboração',
    courses: [
      { title: 'Git e contribuições para projetos Open Source', url: 'https://www.udemy.com/course/git-e-github/' },
      { title: 'Git e GitHub Completo: O Guia passo a passo', url: 'https://www.udemy.com/course/draft/1043780/' },
      { title: 'Git e Github para iniciantes', url: 'https://www.udemy.com/course/git-e-github-para-iniciantes/' },
    ],
  },
  {
    name: 'Banco de dados e linguagens',
    courses: [
      { title: 'Modelagem do Banco de Dados MySQL e linguagem SQL do ZERO', url: 'https://www.udemy.com/course/banco-de-dados-mysql-e-linguagem-sql/' },
      { title: 'Python para Iniciantes', url: 'https://www.udemy.com/course/python-para-iniciantes/' },
    ],
  },
  {
    name: 'Gestão, análise e comunicação',
    courses: [
      { title: 'Feedback Eficiente e a Cultura de Feedback', url: 'https://www.udemy.com/course/feedbackeficiente/' },
      { title: 'Curso de Google Analytics para Iniciantes', url: 'https://www.udemy.com/course/draft/1584994/' },
    ],
  },
];

export const navigation = [
  { label: 'Início', href: '/#inicio' },
  { label: 'Projetos', href: '/projetos/' },
  { label: 'Especialidades', href: '/#especialidades' },
  { label: 'Experiência', href: '/#experiencia' },
  { label: 'Sobre', href: '/sobre/' },
] as const;
