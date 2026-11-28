export interface ProjectMetric {
  value: string;
  label: {
    pt: string;
    en: string;
  };
}

export interface ProjectType {
  id: number;
  title: string;
  description: {
    pt: string;
    en: string;
  };
  image: string;
  tags: string[];
  category: 'frontend' | 'fullstack' | 'mobile' | 'backend' | 'ai';
  github: string;
  live: string;
  linkedin?: string;
  bot?: string;
  imageAlign?: 'top' | 'center' | 'bottom';
  featured?: boolean;
  metrics?: ProjectMetric[];
}

export const projects: ProjectType[] = [
  {
    id: 7,
    title: 'Checa-AI — Assistente de Fact-Checking & EDA',
    description: {
      pt: 'Assistente inteligente de checagem de fatos desenvolvido na Residência em IA (Instituto de Pesquisas Eldorado / UnB • Softex / MCTI). Atuei na liderança da Análise Exploratória de Dados (EDA) de mais de 91 mil textos rotulados (FakenewsBR v6), desenvolvendo pipeline automatizado em Python/Parquet para auditoria de atalhos e vieses (shortcuts), diversidade léxica (TTR, Hapax Legomena), n-grams discriminativos via Log-Odds Ratio e marcadores estilísticos de desinformação.',
      en: 'Intelligent fact-checking assistant developed during the AI Residency (Eldorado Research Institute / UnB • Softex / MCTI). Led the Exploratory Data Analysis (EDA) of 91k+ labeled texts (FakenewsBR v6), building automated Python/Parquet pipelines for shortcut and bias auditing, lexical diversity (TTR, Hapax Legomena), discriminative n-grams via Log-Odds Ratio, and stylistic misinformation markers.'
    },
    image: './images/projects/checa-ai.jpg',
    tags: ['Python', 'EDA', 'Machine Learning', 'NLP', 'Pandas', 'Matplotlib/Seaborn', 'Parquet'],
    category: 'ai',
    github: 'https://github.com/thiago-cg/Checa-AI',
    live: 'https://mariadenis.github.io/crosscheckbr-site/',
    bot: 'https://t.me/fn_tic_bot',
    imageAlign: 'bottom',
    featured: true,
    metrics: [
      { value: '91k+', label: { pt: 'Textos analisados (EDA)', en: 'Texts analyzed (EDA)' } },
      { value: '9', label: { pt: 'Agências de checagem', en: 'Fact-check agencies' } },
      { value: '6 etapas', label: { pt: 'Pipeline com LLMs & BERT', en: 'LLM & BERT pipeline' } },
    ],
  },
  {
    id: 2,
    title: 'Análise de Dados - PrograMaria',
    description: {
      pt: 'Projeto desenvolvido durante o Bootcamp IA e Dados da PrograMaria, focado na manipulação, estruturação e extração de insights a partir de conjuntos de dados.',
      en: 'Project developed during the PrograMaria IA & Data Bootcamp, focused on data manipulation, structuring, and insight extraction from datasets.'
    },
    image: './images/projects/programaria.png',
    tags: ['Python', 'Análise de Dados', 'Inteligência Artificial'],
    category: 'ai',
    github: 'https://github.com/Eliane-orlandin/programaria',
    live: '',
    linkedin: 'https://www.linkedin.com/posts/elianeorlandindocarmo_programaria-diversidadenatecnologia-anaerlisededados-activity-7328934663513624577-6B_I'
  },
  {
    id: 4,
    title: 'Blog pessoal (backend)',
    description: {
      pt: 'API RESTful construída com Java e Spring Boot para o backend de um Blog Pessoal. Permite CRUD de postagens, temas e usuários, com relacionamentos de banco de dados, autenticação, testes unitários e deploy.',
      en: 'RESTful API built with Java and Spring Boot for a personal blog backend. Enables CRUD of posts, topics, and users, with database relationships, security authentication, unit tests, and deployment.'
    },
    image: './images/projects/blogpessoal.jpg',
    tags: ['Java', 'Spring Boot', 'REST API', 'CRUD', 'Security'],
    category: 'backend',
    github: 'https://github.com/Eliane-orlandin/blogpessoal',
    live: ''
  },
  {
    id: 5,
    title: 'E-Commerce livros (backend)',
    description: {
      pt: 'API RESTful construída com Java e Spring Boot para o backend de um e‑commerce de livros. Permite CRUD de livros, gêneros e usuários, com relacionamentos de banco de dados e autenticação de segurança.',
      en: 'RESTful API built with Java and Spring Boot for a books e‑commerce backend. Enables CRUD of books, genres, and users, with database relationships and security authentication.'
    },
    image: './images/projects/ecommerce-livro.jpg',
    tags: ['Java', 'Spring Boot', 'REST API', 'CRUD', 'E‑commerce'],
    category: 'backend',
    github: 'https://github.com/Eliane-orlandin/ecommerce-livro',
    live: ''
  },
  {
    id: 6,
    title: 'Loja Games (backend)',
    description: {
      pt: 'API RESTful construída com Java e Spring Boot para o backend de uma loja de games. Permite CRUD de categorias, produtos e usuários, com relacionamentos de banco de dados e autenticação de segurança.',
      en: 'RESTful API built with Java and Spring Boot for a games store backend. Enables CRUD of categories, products, and users, with database relationships and security authentication.'
    },
    image: './images/projects/loja-games.jpg',
    tags: ['Java', 'Spring Boot', 'REST API', 'CRUD', 'Games'],
    category: 'backend',
    github: 'https://github.com/Eliane-orlandin/generation-projeto-loja-games',
    live: ''
  },
  {
    id: 1,
    title: 'Pokemon TCG Catalog',
    description: {
      pt: 'Aplicação focada em integração com serviços externos, tratamento de dados em JSON e manipulação de coleções, aplicando fortemente os pilares da Programação Orientada a Objetos (POO).',
      en: 'Application focused on integration with external services, JSON data handling, and collection manipulation, heavily applying Object-Oriented Programming (OOP) pillars.'
    },
    image: './images/projects/pokemon.png',
    tags: ['Java', 'REST API', 'Lógica de Programação', 'POO'],
    category: 'fullstack',
    github: 'https://github.com/Eliane-orlandin/PokemonTCG',
    live: '',
    linkedin: 'https://www.linkedin.com/posts/elianeorlandindocarmo_java-desenvolvimentodesoftware-inteligenciaartificial-activity-7443356422232395776-Fzui'
  },
  {
    id: 3,
    title: 'Blog da Li',
    description: {
      pt: 'Um blog profissional e portfólio desenvolvido com foco em performance e criação de conteúdo utilizando o framework Astro, com postagens gerenciadas via Markdown e versionamento estruturado.',
      en: 'A professional blog and portfolio developed with a focus on performance and content creation using the Astro framework, with posts managed via Markdown and structured versioning.'
    },
    image: './images/projects/blog.png',
    tags: ['Astro', 'HTML/CSS', 'Frontend', 'Markdown'],
    category: 'frontend',
    github: 'https://github.com/Eliane-orlandin/eliane-orlandin.github.io',
    live: 'https://eliane-orlandin.github.io',
    linkedin: 'https://www.linkedin.com/posts/elianeorlandindocarmo_tecnologia-desenvolvimentoweb-inteligenciaartificial-activity-7443779679171379201-ITjO',
    imageAlign: 'top'
  }
];
