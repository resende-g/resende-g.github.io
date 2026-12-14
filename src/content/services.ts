import type { Localized } from '../i18n/locales';
import type { PillarId } from './pillars';

export interface Service {
  id: string;
  /** One service per pillar, in canonical order (see pillars.ts). */
  pillar: PillarId;
  title: Localized;
  description: Localized;
  /** What the client receives, as short items. */
  deliverables: Localized[];
  /** Public evidence on this site (project or experience), shown as a short note. */
  evidence?: Localized;
}

/**
 * Services offered to clients and teams, grouped by the three pillars. Each one rests on experience, training or
 * projects already shown on the site; do not offer anything that the curriculum or the projects do not support.
 * AI-assisted automation sits under AI evaluation and secure web systems under security, as deliverables.
 */
export const services: Service[] = [
  {
    id: 'legal-data-qa',
    pillar: 'legalData',
    title: { en: 'Legal data quality audits', 'pt-BR': 'Auditoria de qualidade de dados jurídicos' },
    description: {
      en: 'Completeness, correctness and recall checks on collections of legislation, case law and official gazettes, with reproducible sampling and verification against official sources.',
      'pt-BR': 'Verificação de completude, corretude e revocação de acervos de legislação, jurisprudência e diários oficiais, com amostragem reprodutível e conferência contra fontes oficiais.',
    },
    deliverables: [
      { en: 'Auditable QA method', 'pt-BR': 'Método de QA auditável' },
      { en: 'Root-cause analysis of defects', 'pt-BR': 'Análise de causa-raiz dos defeitos' },
      { en: 'Prioritized fix list', 'pt-BR': 'Lista priorizada de correções' },
    ],
    evidence: {
      en: 'See the case study under Projects and the Jusbrasil experience.',
      'pt-BR': 'Veja o estudo de caso em Projetos e a experiência no Jusbrasil.',
    },
  },
  {
    id: 'ai-evaluation',
    pillar: 'aiEvaluation',
    title: { en: 'Legal AI evaluation and automation', 'pt-BR': 'Avaliação de IA jurídica e automação' },
    description: {
      en: 'Critical evaluation of LLM answers, classifiers and search engines that work with legal content, so that a team knows where its system is right, where it fails and why. Also automation of recurring data and document routines with Python, SQL and AI-assisted tooling (Claude Code, skills, MCP), with documented limits and human review where it matters.',
      'pt-BR': 'Avaliação crítica de respostas de LLMs, classificadores e mecanismos de busca que lidam com conteúdo jurídico, para que a equipe saiba onde o sistema acerta, onde falha e por quê. Também automação de rotinas recorrentes de dados e documentos com Python, SQL e ferramentas assistidas por IA (Claude Code, skills, MCP), com limites documentados e revisão humana onde importa.',
    },
    deliverables: [
      { en: 'Evaluation criteria and test sets', 'pt-BR': 'Critérios de avaliação e conjuntos de teste' },
      { en: 'Annotation guidelines', 'pt-BR': 'Guias de anotação' },
      { en: 'Report with error categories and examples', 'pt-BR': 'Relatório com categorias de erro e exemplos' },
      { en: 'Working scripts or workflows, with a usage guide', 'pt-BR': 'Scripts ou fluxos funcionando, com guia de uso' },
    ],
    evidence: {
      en: 'See the Jusbrasil experience, Esperança and d-BMO under Projects.',
      'pt-BR': 'Veja a experiência no Jusbrasil, a Esperança e o d-BMO em Projetos.',
    },
  },
  {
    id: 'security',
    pillar: 'securityGrc',
    title: { en: 'Information security, GRC and LGPD (technical)', 'pt-BR': 'Segurança da informação, GRC e LGPD (técnico)' },
    description: {
      en: 'Basic security assessment for law firms and small organizations, guided by CIS Controls and ISO/IEC 27001/27002: access control (MFA, role-based profiles, least privilege), phishing awareness and technical support for LGPD compliance. Websites and web systems with authentication, access control and audit trails. Technical work only: it does not replace legal advice.',
      'pt-BR': 'Diagnóstico básico de segurança para escritórios e pequenas organizações, guiado por CIS Controls e ISO/IEC 27001/27002: controle de acesso (MFA, perfis por papel, menor privilégio), conscientização contra phishing e apoio técnico à adequação à LGPD. Sites e sistemas web com autenticação, controle de acesso e trilha de auditoria. Atuação técnica: não substitui assessoria jurídica.',
    },
    deliverables: [
      { en: 'Security checklist and action plan', 'pt-BR': 'Checklist de segurança e plano de ação' },
      { en: 'Access profiles (RBAC) and MFA design', 'pt-BR': 'Desenho de perfis de acesso (RBAC) e MFA' },
      { en: 'Awareness training', 'pt-BR': 'Treinamento de conscientização' },
      { en: 'Secure static or full-stack site', 'pt-BR': 'Site estático ou full-stack seguro' },
    ],
    evidence: { en: 'See CARB Portal and GEDEP under Projects.', 'pt-BR': 'Veja o Portal CARB e o GEDEP em Projetos.' },
  },
];
