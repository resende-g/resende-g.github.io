import type { Localized } from '../i18n/locales';
import type { PillarId } from './pillars';

/** `professional` marks work done for an employer, described as method only (no repository). */
export type ProjectStatus = 'planning' | 'experimental' | 'prototype' | 'mvp' | 'firstRelease' | 'professional';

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
  /** Local mark under public/; omitted for entries without one (the case study, Esperança). */
  icon?: string;
  /** Background behind the icon: 'dark' for light marks on a transparent background. Default is light. */
  iconTone?: 'light' | 'dark';
  technologies: string[];
  status: ProjectStatus;
  /** Individual contribution, when it can be stated from the available record. */
  contribution?: Localized;
  /** Pillars this project shows, in canonical order (see pillars.ts). */
  pillars: PillarId[];
  /** "Connection with my work": how the project ties to the professional profile, shown in a highlighted box. */
  connection?: Localized;
  caseStudy?: CaseStudy;
  /** Internal architecture, rendered inside the same project card. */
  modules?: ProjectModule[];
  /** Omitted only for professional work, which has no public repository. */
  repositoryUrl?: string;
  /** Only link deployments that the project's own README documents. */
  demoUrl?: string;
}

/**
 * Descriptions are summarized from each repository's README (checked on 2026-11-12; Prometeu and Esperança re-read on
 * 2026-12-13). Keep them aligned with the repositories; do not add features or results that are not documented there.
 * Contributions not stated in a README come from the owner (Esperança: architecture and pitch, 2026-12-13).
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
      en: 'Prototype of an AI chatbot for Hackathon+ TJBA 2025 (Challenge 1: citizens’ access to every form of justice). It asks “What is your problem?” in plain language and points the citizen to the right channel: conciliation and mediation, administrative bodies, digital channels or a lawsuit. Accessibility by audio and Libras (Brazilian Sign Language) is part of the design.',
      'pt-BR': 'Protótipo de chatbot de IA do Hackathon+ TJBA 2025 (Desafio 1: acesso do cidadão a todas as formas de justiça). Pergunta “Qual é o seu problema?” em linguagem simples e indica a via adequada: conciliação e mediação, órgãos administrativos, canais digitais ou ação judicial. Acessibilidade por áudio e Libras faz parte do desenho.',
    },
    technologies: ['Google Gemini API', 'Next.js', 'TypeScript', 'Supabase', 'Lovable'],
    status: 'prototype',
    pillars: ['aiEvaluation', 'securityGrc'],
    contribution: {
      en: 'Team project. I designed the project’s architecture and presented the pitch to the TJBA judges.',
      'pt-BR': 'Projeto em equipe. Formulei a arquitetura do projeto e apresentei o pitch aos jurados do TJBA.',
    },
    connection: {
      en: 'AI applied to access to justice, with LGPD, the Access to Information Act and ISO/IEC 27001/27002 secure-development controls written into the architecture from the start.',
      'pt-BR': 'IA aplicada ao acesso à Justiça, com LGPD, Lei de Acesso à Informação e controles de desenvolvimento seguro da ISO/IEC 27001/27002 previstos na arquitetura desde o início.',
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
      en: 'Local converter from text-based PDF to reflowable EPUB 3, with no account, remote service or telemetry. Since version 0.2 it also ingests PDF, EPUB and DOCX as Markdown notes in an Obsidian vault, with provenance (hash, origin and per-paragraph anchors); a hand-edited note is never overwritten, and --force keeps a backup first. In version 0.2.1 the test suite runs in CI on Linux, macOS and Windows; a desktop app is in alpha.',
      'pt-BR': 'Conversor local de PDF textual para EPUB 3 reflowable, sem conta, serviço remoto ou telemetria. Desde a versão 0.2, também ingere PDF, EPUB e DOCX como notas Markdown num vault do Obsidian, com proveniência (hash, origem e âncoras por parágrafo); nota editada à mão não é sobrescrita, e o --force guarda backup antes. Na versão 0.2.1, a suíte de testes roda na CI em Linux, macOS e Windows; o aplicativo desktop está em alpha.',
    },
    icon: 'projects/prometeu.png',
    iconTone: 'dark',
    technologies: ['Python', 'EPUB 3', 'Markdown', 'Obsidian', 'pytest', 'Ruff', 'mypy', 'EPUBCheck'],
    status: 'mvp',
    pillars: ['legalData'],
    connection: {
      en: 'The same problem I handled in QA of legal treatises: turning PDF into structured text without losing notes, tables and hierarchy. Conversion to Markdown already works; the next step, with an approved design, is a graph extracted by rules, with no language model, that external AIs query through MCP. The AI stays outside.',
      'pt-BR': 'Mesmo problema que tratei no QA de doutrina: transformar PDF em texto estruturado sem perder notas, tabelas e hierarquia. A conversão para Markdown já funciona; o próximo passo, com design aprovado, é um grafo extraído por regras, sem modelo de linguagem, que IAs externas consultam via MCP. A IA fica do lado de fora.',
    },
    repositoryUrl: 'https://github.com/resende-g/prometeu',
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
    technologies: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages', 'Google Calendar'],
    status: 'firstRelease',
    pillars: [],
    connection: {
      en: 'Website of the study group where I research data protection, the LGPD and the political economy of digital platforms.',
      'pt-BR': 'Site do grupo de estudos em que pesquiso proteção de dados, LGPD e economia política das plataformas digitais.',
    },
    repositoryUrl: 'https://github.com/gedep-marx/gedep-marx.github.io',
    demoUrl: 'https://gedep-marx.github.io/',
  },
  {
    id: 'd-bmo',
    name: 'd-BMO (BE MORE DARK)',
    description: {
      en: 'Personal local-first AI and information-security project: a handheld device plus interface, orchestration, personal memory, document knowledge and model evaluation, with explicit privacy and permission rules. The ESP32-S3 firmware has 538 simulator tests and compiles in CI; on the bench, display, buttons, radio reception, infrared, microphone and SD card already work on the board. The full assistant is not runnable yet.',
      'pt-BR': 'Projeto pessoal de IA local-first e segurança da informação: dispositivo portátil com interface, orquestração, memória pessoal, conhecimento documental e avaliação de modelos, com regras explícitas de privacidade e permissões. O firmware para ESP32-S3 tem 538 testes em simulador e compila na CI; na bancada, tela, botões, recepção de rádio, infravermelho, microfone e cartão SD já funcionam na placa. O assistente completo ainda não é executável.',
    },
    icon: 'projects/d-bmo.jpg',
    technologies: ['ESP32-S3', 'C++17', 'PlatformIO', 'Ollama', 'RAG', 'QLoRA', 'Hermes (experimental)'],
    status: 'experimental',
    pillars: ['aiEvaluation', 'securityGrc'],
    connection: {
      en: 'AI governance applied, with traceability and control: personal memory with provenance and deletion, scoped permissions with human approval for sensitive actions, and reproducible model evaluation.',
      'pt-BR': 'Governança de IA aplicada, com rastreabilidade e controle: memória pessoal com proveniência e exclusão, permissões com escopo e aprovação humana para ações sensíveis, e avaliação reproduzível de modelos.',
    },
    modules: [
      {
        name: 'd-BMO Body',
        description: {
          en: 'ESP32-S3 handheld with display, controls, audio and modular firmware; peripherals validated on the bench and a Game Boy Color game running under Retro-Go; the device itself is still being assembled.',
          'pt-BR': 'Portátil com ESP32-S3, tela, controles, áudio e firmware modular; periféricos validados na bancada e um jogo de Game Boy Color rodando no Retro-Go; a montagem do aparelho segue em andamento.',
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
          en: 'Local document knowledge layer with RAG and verifiable source references.',
          'pt-BR': 'Camada local de conhecimento documental com RAG e referências verificáveis.',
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
