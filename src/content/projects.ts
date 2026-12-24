import type { Localized } from '../i18n/locales';
import type { PillarId } from './pillars';

/** `professional` marks work done for an employer, described as method only (no repository). */
export type ProjectStatus =
  | 'planning'
  | 'experimental'
  | 'prototype'
  | 'preMvp'
  | 'mvp'
  | 'firstRelease'
  | 'released'
  | 'professional';

export interface ProjectModule {
  name: string;
  description: Localized;
  status: ProjectStatus;
  /** Optional source repository for a component maintained separately from the main project. */
  repositoryUrl?: string;
  repositoryLabel?: Localized;
}

/** Anonymized case study from professional experience: no internal names, numbers or screenshots. */
export interface CaseStudy {
  /** Method, in order. */
  method: Localized[];
  /** What was automated, with its limits. */
  automated: Localized;
  /** Transferable skills. */
  skills: Localized[];
}

export interface Project {
  id: string;
  /** Proper names stay plain strings; descriptive titles are localized. */
  name: string | Localized;
  description: Localized;
  /** Local mark under public/; omitted for entries without one (the case study). */
  icon?: string;
  /** Background behind the icon: 'dark' for light marks on a transparent background. Default is light. */
  iconTone?: 'light' | 'dark';
  /** Opening screen of the project's site or app, 1280×800 (16:10), under public/projects/screens/. */
  screenshot?: { src: string; alt: Localized };
  technologies: string[];
  status: ProjectStatus;
  /** Individual contribution, when it can be stated from the available record. */
  contribution?: Localized;
  /** Spans both columns of the grid, with the text beside the modules or the screenshot (one or the other). For the longer cards. */
  wide?: boolean;
  /** Pillars this project shows, in canonical order (see pillars.ts). */
  pillars: PillarId[];
  /** "Connection with my work": how the project ties to the professional profile, shown in a highlighted box. */
  connection?: Localized;
  caseStudy?: CaseStudy;
  /** Internal architecture, rendered inside the same project card. */
  modules?: ProjectModule[];
  /** Omitted only for professional work and closed-source projects, which have no public repository. */
  repositoryUrl?: string;
  /** Proprietary project with a private repository: the card says so instead of linking to it. */
  closedSource?: boolean;
  /** The project's own website, when it is not a running prototype (see demoUrl). */
  siteUrl?: string;
  /** Only link deployments that the project's own README documents. */
  demoUrl?: string;
}

/**
 * Descriptions are summarized from each repository's README (Esperança v2, Prometeu, Acetes, d-BMO, d-BMO Body and
 * CARB checked on 2026-12-24; GEDEP on 2026-11-12). Keep them aligned with the repositories; do not add features or
 * results that are not documented there. Prometeu and Acetes are released often: name the series (0.3, 0.0.x), not the
 * patch version, so the card does not go stale at every release.
 * Contributions not stated in a README come from the owner (Esperança: architecture and pitch, 2026-12-13).
 * Acetes is proprietary and its repository is private: the owner approved this short public summary, the icon, the link to
 * its public page and a screenshot of that page on 2026-12-24; do not add a repository link, screenshots of the program itself or
 * further detail without asking.
 * Screenshots were taken on 2026-12-24 (CARB and Esperança run locally, CARB with its demo data); retake them when a site changes.
 * The case study describes method only, following the confidentiality rule in experience.ts.
 */
export const projects: Project[] = [
  {
    id: 'qa-case-study',
    name: { en: 'Case study: legal data QA method', 'pt-BR': 'Estudo de caso: método de QA de dados jurídicos' },
    description: {
      en: 'Problem: a large legal collection (legislation, case law, legal publications) that changes every day, where collection, conversion and indexing errors reach the end user unless someone measures them.',
      'pt-BR': 'Problema: um acervo jurídico grande (legislação, jurisprudência, publicações jurídicas) que muda todos os dias, em que erros de coleta, de conversão e de indexação chegam ao usuário final se ninguém medir.',
    },
    technologies: ['SQL', 'Python', 'Claude Code', 'MCP'],
    status: 'professional',
    pillars: ['legalData', 'aiEvaluation'],
    caseStudy: {
      method: [
        { en: 'Reproducible sampling', 'pt-BR': 'Amostragem reprodutível' },
        { en: 'Verification against the official source', 'pt-BR': 'Conferência contra a fonte oficial' },
        { en: 'Defect categorization', 'pt-BR': 'Categorização de defeitos' },
        { en: 'Root cause: collection, indexing or source', 'pt-BR': 'Causa-raiz: coleta, indexação ou fonte' },
        { en: 'Report with evidence to the responsible teams', 'pt-BR': 'Relatório com evidência para os times responsáveis' },
      ],
      automated: {
        en: 'Triage of anomalies with AI and SQL to prioritize human review, with documented coverage limits.',
        'pt-BR': 'Triagem de anomalias com IA e SQL para priorizar a revisão humana, com limites de cobertura documentados.',
      },
      skills: [
        { en: 'Quality metrics design', 'pt-BR': 'Desenho de métricas de qualidade' },
        { en: 'Evaluation against a source of truth', 'pt-BR': 'Avaliação contra fonte de verdade' },
        { en: 'Root-cause analysis and prioritization', 'pt-BR': 'Causa-raiz e priorização' },
        { en: 'Auditable documentation', 'pt-BR': 'Documentação auditável' },
        { en: 'Automation with human review', 'pt-BR': 'Automação com revisão humana' },
      ],
    },
  },
  {
    id: 'esperanca',
    name: 'Esperança',
    description: {
      en: 'Prototype of an AI chatbot born at Hackathon+ TJBA 2025 (Challenge 1: citizens’ access to every form of justice) and rebuilt in December 2026 (v2). People describe the problem in their own words, by text or voice, and it points to the public service in Bahia that can solve it, from the simplest route (consumer agency, ombudsman, conciliation) to a lawsuit. It reads answers aloud, includes VLibras for Brazilian Sign Language and keeps a contact list with source and date checked. Not an official TJBA service.',
      'pt-BR': 'Protótipo de chatbot de IA nascido no Hackathon+ TJBA 2025 (Desafio 1: acesso do cidadão a todas as formas de justiça) e refeito em dezembro de 2026 (v2). A pessoa conta o problema com as próprias palavras, por texto ou voz, e ele indica o serviço público da Bahia que pode resolver, do caminho mais simples (Procon, ouvidoria, conciliação) à ação judicial. Lê as respostas em voz alta, traz o VLibras para Libras e mantém uma lista de contatos com fonte e data de conferência. Não é um serviço oficial do TJBA.',
    },
    icon: 'projects/esperanca.webp',
    iconTone: 'dark',
    screenshot: {
      src: 'projects/screens/esperanca.webp',
      alt: {
        en: 'Esperança home screen: the character beside the question “What is your problem?” and the Speak and Write buttons.',
        'pt-BR': 'Tela inicial da Esperança: a personagem ao lado da pergunta “Qual é o seu problema?” e dos botões Falar e Escrever.',
      },
    },
    technologies: ['Google Gemini API', 'Node.js', 'Express', 'JavaScript', 'VLibras'],
    status: 'prototype',
    pillars: ['aiEvaluation', 'securityGrc'],
    contribution: {
      en: 'Team project at the hackathon (v1, October 2025): I designed the architecture and presented the pitch to the TJBA judges.',
      'pt-BR': 'Projeto em equipe no hackathon (v1, outubro de 2025): formulei a arquitetura e apresentei o pitch aos jurados do TJBA.',
    },
    connection: {
      en: 'AI applied to access to justice, with privacy in the design: the server stores no conversations, location is optional and rounded, and the model’s instructions stay on the server. LGPD and ISO/IEC 27001/27002 were already among the requirements of the first version.',
      'pt-BR': 'IA aplicada ao acesso à Justiça, com privacidade no desenho: o servidor não grava conversas, a localização é opcional e arredondada, e as instruções do modelo ficam só no servidor. LGPD e ISO/IEC 27001/27002 já estavam nos requisitos da primeira versão.',
    },
    repositoryUrl: 'https://github.com/resende-g/Hackthon-TjBa',
  },
  {
    id: 'carb',
    name: 'CARB Portal',
    description: {
      en: 'Full-stack portal for the UFBA School of Law student association (v1.0.0): Supabase Auth with mandatory TOTP, RBAC/RLS, editorial workflow, private document storage and audit logs. Public prototype with synthetic data, not an institutionally approved UFBA system.',
      'pt-BR': 'Portal full-stack do Centro Acadêmico da Faculdade de Direito da UFBA (v1.0.0): Supabase Auth com TOTP obrigatório, RBAC/RLS, fluxo editorial, armazenamento privado de documentos e logs de auditoria. Protótipo público com dados sintéticos, não homologado pela UFBA.',
    },
    icon: 'projects/carb.png',
    iconTone: 'dark',
    screenshot: {
      src: 'projects/screens/carb.webp',
      alt: {
        en: 'CARB Portal notice feed with demo data: a welcome-week notice, the profiles that publish and the most used hashtags.',
        'pt-BR': 'Mural de avisos do Portal CARB com dados de demonstração: aviso da semana de acolhimento, perfis que publicam e hashtags mais usadas.',
      },
    },
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'pgTAP', 'Cloudflare Workers'],
    status: 'firstRelease',
    pillars: ['securityGrc'],
    connection: {
      en: 'Access control in practice: mandatory TOTP, RBAC, deny-by-default Row Level Security and audit logs for traceability. Applied to a student association’s data, with its processing mapped to the LGPD.',
      'pt-BR': 'Controle de acesso na prática: TOTP obrigatório, RBAC, Row Level Security deny-by-default e logs de auditoria para rastreabilidade. Aplicado a dados de uma entidade estudantil, com o tratamento mapeado para a LGPD.',
    },
    contribution: {
      en: 'Developed alongside the technology directorship at CARB (Dec 2024 – Nov 2026), where I maintained the association’s IT infrastructure and website.',
      'pt-BR': 'Desenvolvido em paralelo à diretoria de inovação tecnológica do CARB (dez. 2024 – nov. 2026), onde mantive a infraestrutura de TI e o site da entidade.',
    },
    repositoryUrl: 'https://github.com/resende-g/carb',
    demoUrl: 'https://carb.portal-carb-prototipo.workers.dev',
  },
  {
    id: 'prometeu',
    name: 'Prometeu',
    description: {
      en: 'Local knowledge engine (version 0.3). It turns PDF, EPUB and DOCX into Markdown notes with provenance (hash, origin and per-paragraph anchors) and builds from them a deterministic graph of the statutes, court decisions, public bodies, works and people they cite, with no language model in the core. The graph can be browsed in a local web interface and queried by external AIs through a read-only MCP server. It has a Windows installer; the iPhone app is still being tested. It also converts text-based PDF to EPUB 3. No account and no telemetry: reading, conversion and indexing happen on the user’s machine.',
      'pt-BR': 'Motor local de conhecimento (versão 0.3). Transforma PDF, EPUB e DOCX em notas Markdown com proveniência (hash, origem e âncoras por parágrafo) e monta a partir delas um grafo determinístico das normas, julgados, órgãos, obras e pessoas citados, sem modelo de linguagem no núcleo. O grafo se navega numa interface web local e pode ser consultado por IAs externas por um servidor MCP somente leitura. Tem instalador para Windows; o aplicativo para iPhone ainda está em teste. Também converte PDF textual em EPUB 3. Sem conta e sem telemetria: leitura, conversão e indexação acontecem na máquina do usuário.',
    },
    icon: 'projects/prometeu-busto.webp',
    iconTone: 'dark',
    screenshot: {
      src: 'projects/screens/prometeu.webp',
      alt: {
        en: 'Prometeu website: the headline “Knowledge is fire. Keep yours.” beside a glowing sphere on a black background.',
        'pt-BR': 'Site do Prometeu: o título “Conhecimento é fogo. Guarde o seu.” ao lado de uma esfera acesa em fundo preto.',
      },
    },
    technologies: ['Python', 'SQLite FTS5', 'MCP', 'TypeScript', 'React', 'Markdown', 'EPUB 3', 'pytest', 'GitHub Actions'],
    status: 'released',
    wide: true,
    pillars: ['legalData'],
    connection: {
      en: 'The same problem I handled in QA of legal treatises: turning documents into structured text without losing where each passage came from. Every link in the graph points to the file and the excerpt that support it, so what an AI answers from it can be checked at the source.',
      'pt-BR': 'Mesmo problema que tratei no QA de doutrina: transformar documentos em texto estruturado sem perder de onde veio cada trecho. Cada ligação do grafo aponta para o arquivo e o trecho que a sustentam, e o que uma IA responde a partir dele pode ser conferido na fonte.',
    },
    repositoryUrl: 'https://github.com/resende-g/prometeu',
    siteUrl: 'https://resende-g.github.io/prometeu/',
  },
  {
    id: 'acetes',
    name: 'Acetes',
    description: {
      en: 'Web crawler that is taught instead of programmed: you show it once, in Chrome, the way to a site’s documents and data, and it repeats the path in bulk, with everything stored on your own machine. Before the MVP (versions 0.0.x): tested on Linux and Windows against a local test site, not yet proven on real sites.',
      'pt-BR': 'Crawler que se ensina em vez de se programar: você mostra uma vez, no Chrome, o caminho até os documentos e dados de um site, e ele repete tudo em massa, com os dados guardados na sua máquina. Antes do MVP (versões 0.0.x): testado no Linux e no Windows contra um site de teste local, ainda não provado em sites reais.',
    },
    icon: 'projects/acetes-busto.webp',
    iconTone: 'dark',
    screenshot: {
      src: 'projects/screens/acetes.webp',
      alt: {
        en: 'Acetes website: the headline “The internet is a sea. Acetes knows how to navigate.” beside the bust of a helmsman with an eye patch, over the sea.',
        'pt-BR': 'Site do Acetes: o título “A internet é um mar. O Acetes sabe navegar.” ao lado do busto de um timoneiro de tapa-olho, sobre o mar.',
      },
    },
    technologies: ['Python', 'Google Chrome', 'PostgreSQL', 'pytest', 'GitHub Actions'],
    status: 'preMvp',
    pillars: ['legalData'],
    closedSource: true,
    siteUrl: 'https://resende-g.github.io/acetes-install/',
  },
  {
    id: 'gedep',
    name: 'GEDEP — Grupo de Estudos em Direito e Economia Política',
    description: {
      en: 'Public website of a UFBA School of Law study group on law and political economy: principles, meeting calendar (linked to Google Calendar), records and academic production.',
      'pt-BR': 'Site público de grupo de estudos da Faculdade de Direito da UFBA sobre Direito e Economia Política: carta de princípios, agenda de encontros (integrada ao Google Agenda), registros e produção acadêmica.',
    },
    icon: 'projects/gedep.png',
    iconTone: 'dark',
    screenshot: {
      src: 'projects/screens/gedep.webp',
      alt: {
        en: 'GEDEP website: the “Who are we?” and “How do we work?” sections, with collages in red, black and white.',
        'pt-BR': 'Site do GEDEP: as seções “Quem somos?” e “Como atuamos?”, com colagens em vermelho, preto e branco.',
      },
    },
    technologies: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages', 'Google Calendar'],
    status: 'firstRelease',
    pillars: [],
    connection: {
      en: 'Website of the study group where I research data protection, the LGPD and the political economy of digital platforms.',
      'pt-BR': 'Site do grupo de estudos em que pesquiso proteção de dados, LGPD e economia política das plataformas digitais.',
    },
    repositoryUrl: 'https://github.com/gedep-marx/gedep-marx.github.io',
    siteUrl: 'https://gedep-marx.github.io/',
  },
  {
    id: 'd-bmo',
    name: 'd-BMO (BE MORE DARK)',
    description: {
      en: 'Personal local-first AI and information-security project: a handheld device plus interface, orchestration, personal memory, document knowledge and model evaluation, with explicit privacy and permission rules. The ESP32-S3 firmware has 571 simulator tests and compiles in CI; on the bench, display, buttons, radio reception, microphone and SD card already work on the board. Since December 2026 the project is organized in four parts (Stomach, Heart, Brain and Body), with Prometeu as the base of the knowledge layer. The full assistant is not runnable yet.',
      'pt-BR': 'Projeto pessoal de IA local-first e segurança da informação: dispositivo portátil com interface, orquestração, memória pessoal, conhecimento documental e avaliação de modelos, com regras explícitas de privacidade e permissões. O firmware para ESP32-S3 tem 571 testes em simulador e compila na CI; na bancada, tela, botões, recepção de rádio, microfone e cartão SD já funcionam na placa. Desde dezembro de 2026, o projeto se organiza em quatro partes (Stomach, Heart, Brain e Body), com o Prometeu como base da camada de conhecimento. O assistente completo ainda não é executável.',
    },
    icon: 'projects/d-bmo.webp',
    iconTone: 'dark',
    technologies: ['ESP32-S3', 'C++17', 'PlatformIO', 'Ollama', 'RAG', 'QLoRA', 'Hermes (experimental)'],
    status: 'experimental',
    wide: true,
    pillars: ['aiEvaluation', 'securityGrc'],
    connection: {
      en: 'AI governance applied, with traceability and control: personal memory with provenance and deletion, scoped permissions with human approval for sensitive actions, and reproducible model evaluation.',
      'pt-BR': 'Governança de IA aplicada, com rastreabilidade e controle: memória pessoal com proveniência e exclusão, permissões com escopo e aprovação humana para ações sensíveis, e avaliação reproduzível de modelos.',
    },
    modules: [
      {
        name: 'd-BMO Body',
        description: {
          en: 'ESP32-S3 handheld with display, controls, audio and modular firmware; peripherals validated on the bench and a Game Boy Color game running under Retro-Go; main board schematic drawn; the device itself is still being assembled.',
          'pt-BR': 'Portátil com ESP32-S3, tela, controles, áudio e firmware modular; periféricos validados na bancada e um jogo de Game Boy Color rodando no Retro-Go; esquema da placa principal desenhado; a montagem do aparelho segue em andamento.',
        },
        status: 'experimental',
        repositoryUrl: 'https://github.com/resende-g/d-BMO-body',
        repositoryLabel: {
          en: 'Hardware and firmware',
          'pt-BR': 'Hardware e firmware',
        },
      },
      {
        name: 'd-BMO Interface',
        description: {
          en: 'Conversation interface, dashboard, settings and system status.',
          'pt-BR': 'Interface conversacional, painel, configurações e estado do sistema.',
        },
        status: 'planning',
      },
      {
        name: 'BMO Brain',
        description: {
          en: 'Orchestration core: sessions, context, tool routing, authorization and policies.',
          'pt-BR': 'Núcleo de orquestração: sessões, contexto, roteamento de ferramentas, autorização e políticas.',
        },
        status: 'planning',
      },
      {
        name: 'BMO Heart',
        description: {
          en: 'User-controlled personal memory with provenance, review, export and deletion.',
          'pt-BR': 'Memória pessoal sob controle do usuário, com proveniência, revisão, exportação e exclusão.',
        },
        status: 'planning',
      },
      {
        name: 'BMO Knowledge',
        description: {
          en: 'Local document knowledge layer with verifiable source references, on top of the Prometeu graph; the integration is not implemented yet.',
          'pt-BR': 'Camada local de conhecimento documental com referências verificáveis, sobre o grafo do Prometeu; a integração ainda não foi implementada.',
        },
        status: 'planning',
      },
      {
        name: 'Skills & Policy Gate',
        description: {
          en: 'Scoped capabilities, human approval for sensitive actions, isolated tool execution.',
          'pt-BR': 'Capacidades com escopo, aprovação humana para ações sensíveis e execução isolada.',
        },
        status: 'planning',
      },
      {
        name: 'BMO Model Lab',
        description: {
          en: 'Model inventory and reproducible evaluation; early QLoRA tests showed no consistent gain yet.',
          'pt-BR': 'Inventário de modelos e avaliação reproduzível; testes iniciais de QLoRA ainda sem ganho consistente.',
        },
        status: 'experimental',
      },
    ],
    repositoryUrl: 'https://github.com/resende-g/d-BMO',
  },
];
