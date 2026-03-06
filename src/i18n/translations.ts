import en from "./en.json";
import id from "./id.json";

const translations: Record<string, Record<string, string>> = { en, id };

export function t(key: string, locale: string = "en"): string {
  return translations[locale]?.[key] ?? translations["en"]?.[key] ?? key;
}

export function getLocaleFromUrl(url: URL): string {
  const [, locale] = url.pathname.split("/");
  if (locale === "id") return "id";
  return "en";
}

export function getLocalePath(path: string, locale: string): string {
  if (locale === "en") return path;
  return `/${locale}${path}`;
}
