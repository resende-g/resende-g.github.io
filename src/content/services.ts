import type { Localized } from '../i18n/locales';

export interface Service {
  id: string;
  title: Localized;
  /** Short category tag shown on the hero's numbered cards. */
  tag: Localized;
  description: Localized;
  /** What the client receives, as short items. */
  deliverables: Localized[];
  /** Public evidence on this site (project or experience), shown as a short note. */
  evidence?: Localized;
}

/**
 * Services offered to clients and teams. Each one rests on experience, training or projects already shown on the
 * site; do not offer anything that the curriculum or the projects do not support.
 */
export const services: Service[] = [
  {
    id: 'ai-evaluation',
    title: { en: 'AI and legal search evaluation', 'pt-BR': 'Avaliação de IA e de busca jurídica' },
    tag: { en: 'AI', 'pt-BR': 'IA' },
    description: {
      en: 'Critical evaluation of LLM answers, classifiers and search engines that work with legal content, so that a team knows where its system is right, where it fails and why.',
      'pt-BR': 'Avaliação crítica de respostas de LLMs, classificadores e mecanismos de busca que lidam com conteúdo jurídico, para que a equipe saiba onde o sistema acerta, onde falha e por quê.',
    },
    deliverables: [
      { en: 'Evaluation criteria and test sets', 'pt-BR': 'Critérios de avaliação e conjuntos de teste' },
      { en: 'Annotation guidelines', 'pt-BR': 'Guias de anotação' },
      { en: 'Report with error categories and examples', 'pt-BR': 'Relatório com categorias de erro e exemplos' },
    ],
  },
  {
    id: 'legal-data-qa',
    title: { en: 'Legal data quality audits', 'pt-BR': 'Auditoria de qualidade de dados jurídicos' },
    tag: { en: 'Data', 'pt-BR': 'Dados' },
    description: {
      en: 'Completeness, correctness and recall checks on collections of legislation, case law and official gazettes, with reproducible sampling and verification against official sources.',
      'pt-BR': 'Verificação de completude, corretude e revocação de acervos de legislação, jurisprudência e diários oficiais, com amostragem reprodutível e conferência contra fontes oficiais.',
    },
    deliverables: [
      { en: 'Auditable QA method', 'pt-BR': 'Método de QA auditável' },
      { en: 'Root-cause analysis of defects', 'pt-BR': 'Análise de causa-raiz dos defeitos' },
      { en: 'Prioritized fix list', 'pt-BR': 'Lista priorizada de correções' },
    ],
  },
  {
    id: 'security',
    title: { en: 'Information security and LGPD (technical)', 'pt-BR': 'Segurança da informação e LGPD (técnico)' },
    tag: { en: 'Security', 'pt-BR': 'Segurança' },
    description: {
      en: 'Basic security assessment for law firms and small organizations, guided by CIS Controls and ISO/IEC 27001/27002, phishing awareness training and technical support for LGPD compliance. Technical work only: it does not replace legal advice.',
      'pt-BR': 'Diagnóstico básico de segurança para escritórios e pequenas organizações, guiado por CIS Controls e ISO/IEC 27001/27002, treinamento de conscientização contra phishing e apoio técnico à adequação à LGPD. Atuação técnica: não substitui assessoria jurídica.',
    },
    deliverables: [
      { en: 'Security checklist and action plan', 'pt-BR': 'Checklist de segurança e plano de ação' },
      { en: 'Awareness training', 'pt-BR': 'Treinamento de conscientização' },
    ],
  },
  {
    id: 'web',
    title: { en: 'Secure websites and web systems', 'pt-BR': 'Sites e sistemas web seguros' },
    tag: { en: 'Web', 'pt-BR': 'Web' },
    description: {
      en: 'Institutional websites and web systems built with React, TypeScript and Supabase, with authentication, access control and audit logs where the project needs them.',
      'pt-BR': 'Sites institucionais e sistemas web com React, TypeScript e Supabase, com autenticação, controle de acesso e trilha de auditoria quando o projeto exige.',
    },
    deliverables: [
      { en: 'Static or full-stack site', 'pt-BR': 'Site estático ou full-stack' },
      { en: 'Documentation and handover', 'pt-BR': 'Documentação e entrega do código' },
    ],
    evidence: { en: 'See CARB Portal and GEDEP under Projects.', 'pt-BR': 'Veja o Portal CARB e o GEDEP em Projetos.' },
  },
  {
    id: 'automation',
    title: { en: 'AI-assisted automation', 'pt-BR': 'Automação com IA' },
    tag: { en: 'Automation', 'pt-BR': 'Automação' },
    description: {
      en: 'Automation of recurring data and document routines with Python, SQL and AI-assisted tooling (Claude Code, skills, MCP), with documented limits and human review where it matters.',
      'pt-BR': 'Automação de rotinas recorrentes de dados e documentos com Python, SQL e ferramentas assistidas por IA (Claude Code, skills, MCP), com limites documentados e revisão humana onde importa.',
    },
    deliverables: [
      { en: 'Working scripts or workflows', 'pt-BR': 'Scripts ou fluxos funcionando' },
      { en: 'Usage guide', 'pt-BR': 'Guia de uso' },
    ],
  },
];
