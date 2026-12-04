import { DEFAULT_UI_LANGUAGE, UiLanguage } from '../model/language.model';

/** Maps browser languages such as "ja-JP" or "zh-Hant-TW" to a supported language. */
export function detectUiLanguage(
  browserLanguages: readonly string[],
): UiLanguage {
  for (const tag of browserLanguages) {
    const lower = tag.toLowerCase().replace('_', '-');
    if (lower === 'ja' || lower.startsWith('ja-')) {
      return UiLanguage.JA;
    }
    if (lower === 'zh' || lower.startsWith('zh-')) {
      // Simplified Chinese is not offered, so it falls back to English.
      return /^zh-(cn|sg|hans)/.test(lower) ? UiLanguage.EN : UiLanguage.ZH_TW;
    }
    if (lower === 'en' || lower.startsWith('en-')) {
      return UiLanguage.EN;
    }
  }
  return DEFAULT_UI_LANGUAGE;
}

/** The languages the browser prefers, most preferred first. */
export function getBrowserLanguages(): string[] {
  return navigator.languages?.length
    ? [...navigator.languages]
    : [navigator.language];
}
