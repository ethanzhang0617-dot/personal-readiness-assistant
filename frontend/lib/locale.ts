/** Presentation language only. Never persisted inside athlete data. */
export type Locale = "zh-CN" | "en-US";

export const LOCALE_STORAGE_KEY = "pra.locale";
export const LOCALE_EVENT = "pra:locale";

export function preferredLocale(language: string): Locale {
  return language.toLowerCase().startsWith("zh") ? "zh-CN" : "en-US";
}

export function readLocale(): Locale {
  if (typeof window === "undefined") return "en-US";
  try {
    const value = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (value === "zh-CN" || value === "en-US") return value;
  } catch {
    // A blocked preference store does not block the product.
  }
  return preferredLocale(window.navigator.language || "en-US");
}

export function storeLocale(locale: Locale): void {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // The in-memory choice still applies for this visit.
  }
  window.dispatchEvent(new Event(LOCALE_EVENT));
}

/** Resolve the document language before React starts. */
export const LOCALE_INIT_SCRIPT = `(function(){try{var x=localStorage.getItem("${LOCALE_STORAGE_KEY}");var l=x==="zh-CN"||x==="en-US"?x:(navigator.language||"en-US").toLowerCase().startsWith("zh")?"zh-CN":"en-US";document.documentElement.lang=l;}catch(e){document.documentElement.lang="en-US"}})();`;
