import { DEFAULT_LOCALE, isValidLocale, localeDirection, localeHtmlLang, LOCALES } from "./constants";
import en from "./dictionaries/en";
import ar from "./dictionaries/ar";

const DICTIONARIES = {
  [LOCALES.EN]: en,
  [LOCALES.AR]: ar,
};

export { DEFAULT_LOCALE, isValidLocale, localeDirection, localeHtmlLang, LOCALES } from "./constants";
export { LANGUAGE_STORAGE_KEY } from "./constants";

export function getDictionary(locale) {
  return DICTIONARIES[isValidLocale(locale) ? locale : DEFAULT_LOCALE];
}

export function translate(locale, key, vars) {
  const dict = getDictionary(locale);
  const fallback = getDictionary(DEFAULT_LOCALE);
  let text = dict[key] ?? fallback[key] ?? key;

  if (vars && typeof text === "string") {
    for (const [name, value] of Object.entries(vars)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
  }

  return text;
}

export function applyDocumentLocale(locale) {
  if (typeof document === "undefined") return;

  const next = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const html = document.documentElement;
  html.lang = localeHtmlLang(next);
  html.dir = localeDirection(next);
  html.dataset.locale = next;
  html.classList.toggle("lang-ar", next === LOCALES.AR);
  html.classList.toggle("lang-en", next === LOCALES.EN);
}

/** Keep URLs, emails, and technical identifiers from inheriting wrong bidi. */
export function bidiIsolate(value) {
  if (value == null || value === "") return value;
  return `\u2068${value}\u2069`;
}
