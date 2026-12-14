import type { Localized } from '../i18n/locales';

export interface ExperienceEntry {
  id: string;
  role: Localized;
  organization: string;
  unit?: Localized;
  location: Localized;
  /** Display string, e.g. "Jul 2026 – Present". Kept as text to avoid locale-specific date logic. */
  period: Localized;
  summary?: Localized;
  /** Career path across positions at the same organization, shown right under the role (e.g. a full-time position after an internship). */
  path?: Localized;
  highlights: Localized[];
}

/**
 * Public, generic descriptions: role, employer and period only where already public; activities described as
 * transferable skills, without internal team or system names, metrics, volumes or process details.
 */
export const experience: ExperienceEntry[] = [
  {
    id: 'jusbrasil-analyst',
    role: { en: 'Legal Quality Analyst I', 'pt-BR': 'Analista de Qualidade Jurídica I' },
    organization: 'Jusbrasil',
    location: { en: 'Salvador, Brazil', 'pt-BR': 'Salvador, BA' },
    period: { en: 'Jul 2026 – Dec 2026', 'pt-BR': 'jul. 2026 – dez. 2026' },
    path: { en: 'Hired full-time after the internship (Nov 2025 – Jun 2026)', 'pt-BR': 'Efetivado após o estágio (nov. 2025 – jun. 2026)' },
    summary: {
      en: 'Quality assurance of legal content datasets: completeness, correctness and recall, validation of automated collection, and evaluation of AI and search outputs in the legal domain. A bridge between the legal and data teams: I turned legal criteria into reproducible checks.',
      'pt-BR': 'Garantia de qualidade de acervos de conteúdo jurídico: completude, corretude e revocação, validação da coleta automatizada e avaliação de saídas de IA e de busca no domínio jurídico. Ponte entre o time jurídico e o de dados: traduzi critérios jurídicos em verificações reproduzíveis.',
    },
    highlights: [
      {
        en: 'Designed the correctness QA method and audited completeness, correctness and recall against official sources, with reproducible SQL sampling, defect categorization and evidence-backed reports.',
        'pt-BR': 'Desenhei o método de QA de corretude e auditei completude, corretude e revocação contra fontes oficiais, com amostragem reprodutível em SQL, categorização de defeitos e relatórios com evidências.',
      },
      {
        en: 'Validation of automated crawlers and root-cause analysis (collection, indexing or source), escalated with evidence in Jira.',
        'pt-BR': 'Validação de crawlers e análise de causa-raiz (coleta, indexação ou fonte), escalada com evidências no Jira.',
      },
      {
        en: 'Designed automated triage of structural anomalies in legal texts to prioritize review, and automated recurring QA routines with AI (Claude Code, skills, MCP connectors integrated with BigQuery, Jira and Slack).',
        'pt-BR': 'Desenhei a triagem automatizada de anomalias estruturais em textos jurídicos para priorizar a revisão e automatizei rotinas recorrentes de QA com IA (Claude Code, skills, conectores MCP integrados a BigQuery, Jira e Slack).',
      },
      {
        en: 'Evaluation of AI and legal-search answers, and structuring of legal data for LLM consumption.',
        'pt-BR': 'Avaliação de respostas de IA e de busca jurídica e estruturação de dados jurídicos para consumo por LLMs.',
      },
      {
        en: 'Documentation and weekly reports to management and leadership.',
        'pt-BR': 'Documentação e relatórios semanais para gestão e liderança.',
      },
    ],
  },
  {
    id: 'jusbrasil-intern',
    role: { en: 'Data Collection Intern', 'pt-BR': 'Estagiário, Data Collection' },
    organization: 'Jusbrasil',
    location: { en: 'Salvador, Brazil', 'pt-BR': 'Salvador, BA' },
    period: { en: 'Nov 2025 – Jun 2026', 'pt-BR': 'nov. 2025 – jun. 2026' },
    path: {
      en: 'Followed by a full-time position as Legal Quality Analyst I (Jul 2026 – Dec 2026)',
      'pt-BR': 'Seguido de efetivação como Analista de Qualidade Jurídica I (jul. 2026 – dez. 2026)',
    },
    highlights: [
      {
        en: 'Structural validation of converted legal publications (notes, tables, section hierarchy, metadata) before ingestion, reporting systematic defects with evidence.',
        'pt-BR': 'Validação estrutural de publicações jurídicas convertidas (notas, tabelas, hierarquia de seções, metadados) antes da ingestão, com relato de defeitos sistemáticos e evidências.',
      },
      {
        en: 'Recall validation of automated collection of case law and legislation, with root-cause reports.',
        'pt-BR': 'Validação de revocação da coleta automatizada de jurisprudência e legislação, com relatórios de causa-raiz.',
      },
      {
        en: 'Daily monitoring of official publications and evidence-based escalation.',
        'pt-BR': 'Acompanhamento diário de publicações oficiais e escalonamento baseado em evidências.',
      },
      {
        en: 'Annotation of legal documents for model training and authorship of annotation guidelines with quality criteria.',
        'pt-BR': 'Anotação de documentos jurídicos para treinamento de modelos e elaboração do guia de anotação com critérios de qualidade.',
      },
    ],
  },
  {
    id: 'bahiana-technician',
    role: { en: 'IT Technician', 'pt-BR': 'Técnico de Informática' },
    organization: 'Escola Bahiana de Medicina e Saúde Pública',
    location: { en: 'Salvador, Brazil', 'pt-BR': 'Salvador, BA' },
    period: { en: 'Sep 2022 – Oct 2025', 'pt-BR': 'set. 2022 – out. 2025' },
    highlights: [
      {
        en: 'Vulnerability management and remediation with Microsoft Defender.',
        'pt-BR': 'Gestão e tratamento de vulnerabilidades com Microsoft Defender.',
      },
      // TODO(Resende): informar quantos dispositivos eram geridos pelo Intune (nao confirmado; nao afirmar cobertura do parque inteiro).
      {
        en: 'Device management and policy enforcement with Microsoft Intune.',
        'pt-BR': 'Gerenciamento de dispositivos e aplicação de políticas com Microsoft Intune.',
      },
      {
        en: 'Operation and monitoring of a Cloudflare WAF to protect web applications.',
        'pt-BR': 'Operação e monitoramento de WAF com Cloudflare para proteção de aplicações web.',
      },
      // TODO(Resende): informar quantas pessoas foram treinadas (nao confirmado).
      {
        en: 'Phishing incident handling and security awareness training for employees.',
        'pt-BR': 'Tratamento de incidentes de phishing e treinamentos de conscientização em segurança para colaboradores.',
      },
      {
        en: 'Support in aligning controls with ISO/IEC 27001 and in meeting compliance demands together with the legal department.',
        'pt-BR': 'Apoio à adequação de controles à ISO/IEC 27001 e às demandas de compliance junto ao setor jurídico.',
      },
      {
        en: 'Administration of the OS image deployment server, monitoring of performance, storage and network, and user support, at an institution with a fleet of 3,000 desktops and more than 400 notebooks.',
        'pt-BR': 'Administração de servidor de deploy de imagens de SO, monitoramento de desempenho, armazenamento e rede, e suporte a usuários, em instituição com parque de 3.000 desktops e mais de 400 notebooks.',
      },
    ],
  },
  {
    id: 'bahiana-apprentice',
    role: { en: 'IT Support Apprentice', 'pt-BR': 'Jovem Aprendiz, Suporte de TI' },
    organization: 'Escola Bahiana de Medicina e Saúde Pública',
    location: { en: 'Salvador, Brazil', 'pt-BR': 'Salvador, BA' },
    period: { en: 'Sep 2020 – Aug 2022', 'pt-BR': 'set. 2020 – ago. 2022' },
    highlights: [
      {
        en: 'Supervised technical support, equipment maintenance, and support for information security initiatives.',
        'pt-BR': 'Suporte técnico supervisionado, manutenção de equipamentos e apoio a ações de segurança da informação.',
      },
    ],
  },
];
