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
  /** Brief integrated presentation (professional, technological, academic), kept generic about the employer's operations. */
  summary: Localized;
  /** Availability line shown above the name in the hero. Set to `null` to hide it. */
  availability: Localized | null;
  /** Short facts shown as big numbers in the hero. Only verifiable facts. */
  stats: { value: string; label: Localized }[];
  /** Technologies shown under the hero's service cards. */
  stack: string[];
  location: Localized;
  links: ProfileLink[];
}

export const profile: Profile = {
  name: 'Gabriel Almeida Resende',
  tagline: [
    { en: 'Data Quality & AI', 'pt-BR': 'Dados e IA' },
    { en: 'Information Security', 'pt-BR': 'Segurança da Informação' },
    { en: 'Law & Technology', 'pt-BR': 'Direito e Tecnologia' },
  ],
  summary: {
    en: 'I work where **law, data and technology** meet: **quality assurance of legal data**, **evaluation of AI systems** and legal search, information security, and secure web development. Experience as a Legal Quality Analyst at a legal technology company and in IT infrastructure and security at a healthcare institution. Information Security technologist (degree completed) and law student at the Federal University of Bahia (UFBA).',
    'pt-BR': 'Atuo na interseção entre **Direito, dados e tecnologia**: garantia de **qualidade de dados jurídicos**, **avaliação de sistemas de IA** e de busca jurídica, segurança da informação e desenvolvimento web seguro. Experiência como Analista de Qualidade Jurídica em uma legaltech e em infraestrutura e segurança de TI em instituição de saúde. Tecnólogo em Segurança da Informação e graduando em Direito na UFBA.',
  },
  availability: {
    en: 'Open to new opportunities and project-based work',
    'pt-BR': 'Disponível para novas oportunidades e projetos sob demanda',
  },
  stats: [
    { value: '2020', label: { en: 'working in IT since', 'pt-BR': 'trabalhando com TI desde' } },
    { value: '4', label: { en: 'public projects', 'pt-BR': 'projetos públicos' } },
    { value: '2', label: { en: 'degrees: InfoSec and Law', 'pt-BR': 'formações: Segurança e Direito' } },
  ],
  stack: ['Python', 'SQL', 'TypeScript', 'React', 'Supabase', 'LGPD'],
  location: { en: 'Salvador, Bahia, Brazil', 'pt-BR': 'Salvador, Bahia, Brasil' },
  links: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/resende-g' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/gabriel-almeida-resende' },
    { id: 'orcid', label: 'ORCID', url: 'https://orcid.org/0009-0002-0449-7686' },
    { id: 'lattes', label: 'Lattes', url: 'http://lattes.cnpq.br/4047444124061674' },
  ],
};
