export const LOCALES = {
  EN: "en",
  AR: "ar",
};

export const DEFAULT_LOCALE = LOCALES.EN;
export const LANGUAGE_STORAGE_KEY = "ui-language";

export function isValidLocale(value) {
  return value === LOCALES.EN || value === LOCALES.AR;
}

export function localeDirection(locale) {
  return locale === LOCALES.AR ? "rtl" : "ltr";
}

export function localeHtmlLang(locale) {
  return locale === LOCALES.AR ? "ar" : "en";
}
