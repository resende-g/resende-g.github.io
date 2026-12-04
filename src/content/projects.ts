import type { Localized } from '../i18n/locales';

export type ProjectStatus = 'planning' | 'experimental' | 'prototype' | 'mvp' | 'firstRelease';

export interface ProjectModule {
  name: string;
  description: Localized;
  status: ProjectStatus;
  /** Optional source repository for a component maintained separately from the main project. */
  repositoryUrl?: string;
  repositoryLabel?: Localized;
}

export interface Project {
  id: string;
  name: string;
  description: Localized;
  icon: string;
  /** Background behind the icon: 'dark' for light marks on a transparent background. Default is light. */
  iconTone?: 'light' | 'dark';
  technologies: string[];
  status: ProjectStatus;
  /** Individual contribution, when it can be stated from the available record. */
  contribution?: Localized;
  /** Internal architecture, rendered inside the same project card. */
  modules?: ProjectModule[];
  repositoryUrl: string;
  /** Only link deployments that the project's own README documents. */
  demoUrl?: string;
}

/**
 * Descriptions are summarized from each repository's README (checked on 2026-11-12).
 * Keep them aligned with the repositories; do not add features or results that are not documented there.
 */
export const projects: Project[] = [
  {
    id: 'carb',
    name: 'CARB Portal',
    description: {
      en: 'Full-stack portal for the UFBA School of Law student association (v1.0.0): Supabase Auth with mandatory TOTP, RBAC/RLS, editorial workflow, private document storage and audit logs. Public prototype with synthetic data, not an institutionally approved UFBA system.',
      'pt-BR': 'Portal full-stack do Centro Acadêmico da Faculdade de Direito da UFBA (v1.0.0): Supabase Auth com TOTP obrigatório, RBAC/RLS, fluxo editorial, armazenamento privado de documentos e logs de auditoria. Protótipo público com dados sintéticos, não homologado pela UFBA.',
    },
    icon: 'projects/carb.png',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'pgTAP', 'Cloudflare Workers'],
    status: 'firstRelease',
    contribution: {
      en: 'Developed alongside the technology directorship at CARB, where I maintain the association’s IT infrastructure and website.',
      'pt-BR': 'Desenvolvido em paralelo à diretoria de inovação tecnológica do CARB, onde mantenho a infraestrutura de TI e o site da entidade.',
    },
    repositoryUrl: 'https://github.com/resende-g/carb',
    demoUrl: 'https://carb.portal-carb-prototipo.workers.dev',
  },
  {
    id: 'd-bmo',
    name: 'd-BMO (BE MORE DARK)',
    description: {
      en: 'Personal local-first AI and information-security project: a handheld device plus interface, orchestration, personal memory, document knowledge and model evaluation, with explicit privacy and permission rules. The ESP32-S3 firmware compiles in CI with 538 simulator tests; the full assistant is not runnable yet.',
      'pt-BR': 'Projeto pessoal de IA local-first e segurança da informação: dispositivo portátil com interface, orquestração, memória pessoal, conhecimento documental e avaliação de modelos, com regras explícitas de privacidade e permissões. O firmware para ESP32-S3 compila na CI com 538 testes em simulador; o assistente completo ainda não é executável.',
    },
    icon: 'projects/d-bmo.jpg',
    technologies: ['ESP32-S3', 'C++17', 'PlatformIO', 'Ollama', 'RAG', 'QLoRA', 'Hermes (experimental)'],
    status: 'experimental',
    modules: [
      {
        name: 'd-BMO Body',
        description: {
          en: 'ESP32-S3 handheld with display, controls, audio and modular firmware; tested with simulators, hardware validation pending.',
          'pt-BR': 'Portátil com ESP32-S3, tela, controles, áudio e firmware modular; testado em simuladores, validação em hardware pendente.',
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
  {
    id: 'prometeu',
    name: 'Prometeu',
    description: {
      en: 'Local converter from text-based PDF to reflowable EPUB 3, with no account, remote service or telemetry. The CLI MVP is verified on macOS and Linux in CI; a desktop app is in alpha.',
      'pt-BR': 'Conversor local de PDF textual para EPUB 3 reflowable, sem conta, serviço remoto ou telemetria. O MVP da CLI é verificado em macOS e Linux na CI; o aplicativo desktop está em alpha.',
    },
    icon: 'projects/prometeu.png',
    iconTone: 'dark',
    technologies: ['Python', 'EPUB 3', 'pytest', 'Ruff', 'mypy', 'EPUBCheck'],
    status: 'mvp',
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
    repositoryUrl: 'https://github.com/gedep-marx/gedep-marx.github.io',
    demoUrl: 'https://gedep-marx.github.io/',
  },
];
