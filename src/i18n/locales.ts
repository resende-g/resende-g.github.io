/**
 * Supported locales. To add a language:
 * 1. Append its BCP 47 tag here.
 * 2. Add a dictionary in ./locales/<tag>.ts and register it in ./index.ts.
 * 3. Fill the new key in every `Localized` field under src/content (the compiler lists what is missing).
 */
export const SUPPORTED_LOCALES = ['en', 'pt-BR'] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

/** Locale of the static HTML in index.html (kept in English for search and link previews). */
export const DEFAULT_LOCALE: Locale = 'en';

/** Locale used when neither a saved preference nor the browser language points to a supported one. */
export const FALLBACK_LOCALE: Locale = 'pt-BR';

/** A piece of content with one value per supported locale. */
export type Localized = Record<Locale, string>;

/** Native-language label shown in the language switch. */
export const LOCALE_LABELS: Record<Locale, { short: string; name: string }> = {
  en: { short: 'EN', name: 'English' },
  'pt-BR': { short: 'PT', name: 'Português (Brasil)' },
};

/**
 * Chooses the initial locale: a saved preference wins; otherwise the first browser language decides
 * ("en*" → en, "pt*" → pt-BR); any other language falls back to Portuguese.
 */
export function pickLocale(stored: unknown, browserLanguages: readonly string[] | undefined): Locale {
  if (isLocale(stored)) return stored;
  for (const language of browserLanguages ?? []) {
    const tag = typeof language === 'string' ? language.trim().toLowerCase() : '';
    if (tag.startsWith('en')) return 'en';
    if (tag.startsWith('pt')) return 'pt-BR';
  }
  return FALLBACK_LOCALE;
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (SUPPORTED_LOCALES as readonly string[]).includes(value);
}
