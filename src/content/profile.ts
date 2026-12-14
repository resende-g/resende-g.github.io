import type { Localized } from '../i18n/locales';

export interface ProfileLink {
  id: 'github' | 'linkedin' | 'orcid' | 'lattes';
  label: string;
  url: string;
}

export interface Profile {
  name: string;
  /** Short professional identification shown under the name, one item per role or field. */
  tagline: Localized[];
  /** The pitch, in one or two sentences. */
  summary: Localized;
  /** Credentials shown on one line under the pitch, joined by " · ". */
  credentials: Localized[];
  /** Proof strip right below the hero: short items, no internal numbers. */
  proofs: Localized[];
  /** Availability line shown above the name in the hero. Set to `null` to hide it. */
  availability: Localized | null;
  location: Localized;
  links: ProfileLink[];
}

export const profile: Profile = {
  name: 'Gabriel Almeida Resende',
  tagline: [
    { en: 'Legal data & AI', 'pt-BR': 'Dados jurídicos e IA' },
    { en: 'Security, GRC & Privacy', 'pt-BR': 'Segurança, GRC e Privacidade' },
    { en: 'Law & Technology', 'pt-BR': 'Direito e Tecnologia' },
  ],
  summary: {
    en: 'Brazilian justice has become a data system. I audit legal data and systems against official sources and security controls, with evidence and traceability.',
    'pt-BR': 'A Justiça brasileira virou um sistema de dados. Audito dados e sistemas jurídicos contra fontes oficiais e controles de segurança, com evidência e rastreabilidade.',
  },
  credentials: [
    { en: 'Legal Quality Analyst (Jusbrasil, 2026)', 'pt-BR': 'Analista de Qualidade Jurídica (Jusbrasil, 2026)' },
    { en: 'Information Security technologist', 'pt-BR': 'Tecnólogo em Segurança da Informação' },
    { en: 'Law at UFBA', 'pt-BR': 'Direito/UFBA' },
  ],
  proofs: [
    {
      en: 'Legislation, case law and legal treatises audited against official sources',
      'pt-BR': 'Legislação, jurisprudência e doutrina auditadas contra fontes oficiais',
    },
    {
      en: 'Defender, Intune and Cloudflare WAF at a large healthcare institution',
      'pt-BR': 'Defender, Intune e Cloudflare WAF em instituição de saúde de grande porte',
    },
    { en: 'Portal with mandatory TOTP, RBAC and RLS', 'pt-BR': 'Portal com TOTP obrigatório, RBAC e RLS' },
    { en: 'LGPD and platforms research (GEDEP/UFBA)', 'pt-BR': 'Pesquisa em LGPD e plataformas (GEDEP/UFBA)' },
  ],
  availability: {
    en: 'Open to new opportunities and project-based work',
    'pt-BR': 'Disponível para novas oportunidades e projetos sob demanda',
  },
  location: { en: 'Salvador, Bahia, Brazil', 'pt-BR': 'Salvador, Bahia, Brasil' },
  links: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/resende-g' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/gabriel-almeida-resende' },
    { id: 'orcid', label: 'ORCID', url: 'https://orcid.org/0009-0002-0449-7686' },
    { id: 'lattes', label: 'Lattes', url: 'http://lattes.cnpq.br/4047444124061674' },
  ],
};
