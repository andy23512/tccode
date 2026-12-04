/** The languages the UI is available in. The values are the file names of the texts in `public/assets/i18n`. */
export enum UiLanguage {
  EN = 'en',
  ZH_TW = 'zh-TW',
  JA = 'ja',
}

export const DEFAULT_UI_LANGUAGE = UiLanguage.EN;

/** `name` is shown in the language's own script, so it can be found from any language. */
export const UI_LANGUAGE_OPTIONS: { value: UiLanguage; name: string }[] = [
  { value: UiLanguage.EN, name: 'English' },
  { value: UiLanguage.ZH_TW, name: '繁體中文' },
  { value: UiLanguage.JA, name: '日本語' },
];

export function isUiLanguage(value: unknown): value is UiLanguage {
  return UI_LANGUAGE_OPTIONS.some((option) => option.value === value);
}
