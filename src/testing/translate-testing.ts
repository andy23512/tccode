import {
  EnvironmentProviders,
  inject,
  provideAppInitializer,
  Provider,
} from '@angular/core';
import {
  provideTranslateService,
  TranslateLoader,
  TranslateService,
  TranslationObject,
} from '@ngx-translate/core';
import { Observable, of } from 'rxjs';

// `require` because the JSON files have no default export under Jest.
export const TRANSLATIONS: Record<string, TranslationObject> = {
  en: require('../../public/assets/i18n/en.json'),
  'zh-TW': require('../../public/assets/i18n/zh-TW.json'),
  ja: require('../../public/assets/i18n/ja.json'),
};

/** Serves the real texts from memory, so tests need no HTTP. */
class InMemoryLoader implements TranslateLoader {
  getTranslation(lang: string): Observable<TranslationObject> {
    return of(TRANSLATIONS[lang] ?? {});
  }
}

export function provideTranslateTesting(): (Provider | EnvironmentProviders)[] {
  return [
    provideTranslateService({
      lang: 'en',
      fallbackLang: 'en',
      loader: { provide: TranslateLoader, useClass: InMemoryLoader },
    }),
    // The loader answers synchronously, so the texts are there from the start.
    provideAppInitializer(() => {
      inject(TranslateService).use('en');
    }),
  ];
}
