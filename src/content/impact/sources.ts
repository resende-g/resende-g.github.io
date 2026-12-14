import type { Localized } from '../../i18n/locales';

/** A public source behind a figure, always over https. */
export interface SourceLink {
  id: string;
  label: Localized;
  url: string;
}
