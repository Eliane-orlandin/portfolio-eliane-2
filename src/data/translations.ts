export interface TimelineItem {
  period: string;
  role: string;
  org: string;
  highlight?: boolean;
}

export interface TranslationType {
  nav: {
    home: string;
    about: string;
    projects: string;
    contact: string;
  };
  hero: {
    greeting: string;
    role: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  about: {
    title: string;
    p1: string;
    p2: string;
    skillsTitle: string;
    timelineTitle: string;
    timeline: TimelineItem[];
  };
  projects: {
    title: string;
    subtitle: string;
    all: string;
    ai: string;
    featuredBadge: string;
    viewCode: string;
    viewLive: string;
    viewPost: string;
    viewBot: string;
    readMore: string;
    closeModal: string;
    noProjects: string;
  };
  contact: {
    title: string;
    subtitle: string;
    infoTitle: string;
    infoText: string;
    emailLabel: string;
    locationLabel: string;
    locationValue: string;
    copyEmail: string;
    copiedEmail: string;
    sendEmail: string;
  };
  footer: {
    text: string;
  };
}

export const translations: Record<'pt' | 'en', TranslationType> = {
  pt: {
    nav: {
      home: 'Início',
      about: 'Sobre',
      projects: 'Projetos',
      contact: 'Contato',
    },
    hero: {
      greeting: 'Olá, eu sou Eliane Orlandin',
      role: 'Desenvolvedora de Software | Residente em Inteligência Artificial',
      description: 'Desenvolvedora de software e Residente em IA no Instituto de Pesquisas Eldorado / UnB. Unindo a robustez do backend (Java/Spring Boot) à engenharia de dados e soluções de Inteligência Artificial (Python, NLP e Machine Learning) para resolver problemas complexos com código limpo e pensamento crítico.',
      ctaPrimary: 'Ver Projetos',
      ctaSecondary: 'Entre em contato',
    },
    about: {
      title: 'Sobre Mim',
      p1: 'Desenvolvedora de software e Residente em Inteligência Artificial no Instituto de Pesquisas Eldorado / UnB (programa apoiado pelo PBIA/MCTI/Softex). Graduada em Análise e Desenvolvimento de Sistemas (Estácio) e com formação intensiva em backend Java pela Generation Brasil, unindo arquitetura de APIs RESTful a pipelines de dados, NLP e Machine Learning.',
      p2: 'Possuo experiência prática em Análise Exploratória de Dados (EDA) em larga escala, auditoria de vieses para modelos de IA e vivência ágil (Scrum) na Advocacia-Geral da União (AGU). Minha bagagem anterior de 15 anos em liderança e gestão (como Chefe Confeiteira) fortaleceu soft skills essenciais que hoje aplico na engenharia de software: comunicação empática, resiliência sob pressão e rigor com qualidade.',
      skillsTitle: 'Minhas Habilidades',
      timelineTitle: 'Minha Trajetória',
      timeline: [
        {
          period: 'Atual',
          role: 'Residente em Inteligência Artificial',
          org: 'Instituto de Pesquisas Eldorado / UnB (PBIA / MCTI / Softex)',
          highlight: true,
        },
        {
          period: 'Formação',
          role: 'Bootcamp Desenvolvedora Java Full Stack',
          org: 'Generation Brasil',
        },
        {
          period: 'Experiência',
          role: 'Estagiária em Tecnologia (Scrum & Suporte Dev)',
          org: 'Advocacia-Geral da União (AGU)',
        },
        {
          period: 'Graduação',
          role: 'Análise e Desenvolvimento de Sistemas',
          org: 'Universidade Estácio',
        },
        {
          period: '15 anos',
          role: 'Liderança de Equipes & Chefe Confeiteira',
          org: 'Gestão de Processos, Atendimento & Controle de Qualidade',
        },
      ],
    },
    projects: {
      title: 'Meus Projetos',
      subtitle: 'Uma seleção de trabalhos desenvolvidos com foco em qualidade, engenharia e inteligência artificial.',
      all: 'Todos',
      ai: 'IA & Dados',
      featuredBadge: 'Projeto em Destaque • Residência em IA',
      viewCode: 'Código',
      viewLive: 'Projeto',
      viewPost: 'Post',
      viewBot: 'Bot Telegram',
      readMore: 'Ver detalhes',
      closeModal: 'Fechar',
      noProjects: 'Nenhum projeto encontrado para esta categoria.',
    },
    contact: {
      title: 'Vamos conversar?',
      subtitle: 'Estou aberta a novas oportunidades em Engenharia de Software, Backend e Inteligência Artificial.',
      infoTitle: 'Canais de Contato',
      infoText: 'Sinta-se à vontade para enviar um e-mail ou se conectar comigo no LinkedIn e GitHub. Responderei o mais rápido possível!',
      emailLabel: 'E-mail',
      locationLabel: 'Localização',
      locationValue: 'Brasília e São Paulo, Brasil',
      copyEmail: 'Copiar e-mail',
      copiedEmail: 'E-mail copiado!',
      sendEmail: 'Enviar e-mail',
    },
    footer: {
      text: 'Desenvolvido com ❤️ por Eliane Orlandin. Todos os direitos reservados.',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      contact: 'Contact',
    },
    hero: {
      greeting: "Hi, I'm Eliane Orlandin",
      role: 'Software Developer | AI Resident',
      description: 'Software Developer and Artificial Intelligence Resident at Eldorado Research Institute / UnB. Combining backend robustness (Java/Spring Boot) with data engineering and AI solutions (Python, NLP, and Machine Learning) to solve complex problems with clean code and critical thinking.',
      ctaPrimary: 'View Projects',
      ctaSecondary: 'Get in touch',
    },
    about: {
      title: 'About Me',
      p1: 'Software Developer and Artificial Intelligence Resident at Eldorado Research Institute / UnB (supported by PBIA/MCTI/Softex). Graduated in Systems Analysis and Development (Estácio) with intensive Java backend training at Generation Brasil, bridging RESTful API architecture with data pipelines, NLP, and Machine Learning.',
      p2: 'I have hands-on experience in large-scale Exploratory Data Analysis (EDA), bias auditing for AI models, and agile corporate workflows (Scrum) at the Attorney General\'s Office (AGU). My previous 15-year background in leadership and management (as Head Pastry Chef) forged core soft skills I bring to software engineering: empathetic communication, resilience under pressure, and strict quality control.',
      skillsTitle: 'My Skills',
      timelineTitle: 'My Journey',
      timeline: [
        {
          period: 'Present',
          role: 'Artificial Intelligence Resident',
          org: 'Eldorado Research Institute / UnB (PBIA / MCTI / Softex)',
          highlight: true,
        },
        {
          period: 'Bootcamp',
          role: 'Full Stack Java Developer Bootcamp',
          org: 'Generation Brasil',
        },
        {
          period: 'Experience',
          role: 'Tech Intern (Scrum & Dev Support)',
          org: "Attorney General's Office (AGU)",
        },
        {
          period: 'Degree',
          role: 'Systems Analysis and Development',
          org: 'Estácio University',
        },
        {
          period: '15 years',
          role: 'Team Leadership & Head Pastry Chef',
          org: 'Process Management, Customer Service & Quality Control',
        },
      ],
    },
    projects: {
      title: 'My Projects',
      subtitle: 'A selection of works developed with focus on quality, engineering, and artificial intelligence.',
      all: 'All',
      ai: 'AI & Data',
      featuredBadge: 'Featured Project • AI Residency',
      viewCode: 'Code',
      viewLive: 'Live Site',
      viewPost: 'Post',
      viewBot: 'Telegram Bot',
      readMore: 'View details',
      closeModal: 'Close',
      noProjects: 'No projects found for this category.',
    },
    contact: {
      title: "Let's Connect",
      subtitle: 'Open to new opportunities in Software Engineering, Backend, and Artificial Intelligence.',
      infoTitle: 'Contact Channels',
      infoText: 'Feel free to send me an email or connect on LinkedIn and GitHub. I will get back to you as soon as possible!',
      emailLabel: 'E-mail',
      locationLabel: 'Location',
      locationValue: 'Brasília & São Paulo, Brazil',
      copyEmail: 'Copy email',
      copiedEmail: 'Email copied!',
      sendEmail: 'Send email',
    },
    footer: {
      text: 'Designed & Built with ❤️ by Eliane Orlandin. All rights reserved.',
    },
  },
};
