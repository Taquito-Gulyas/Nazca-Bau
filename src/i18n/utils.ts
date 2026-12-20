import { getRelativeLocaleUrl } from 'astro:i18n';
import { defaultLang, ui, type Lang, type UiKey } from './ui';

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return first in ui ? (first as Lang) : defaultLang;
}

export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

/** URL of the same page in another locale, e.g. "/" <-> "/en/" */
export function localeUrl(lang: Lang, path = '/') {
  return getRelativeLocaleUrl(lang, path);
}
