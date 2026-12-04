import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { isUiLanguage, UiLanguage } from '../model/language.model';
import { SettingStore } from '../store/setting.store';
import { detectUiLanguage, getBrowserLanguages } from '../util/language.util';

/**
 * The language of the UI: the one the user chose, or else the browser's. A saved
 * value that is not a supported language is ignored.
 */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  private settingStore = inject(SettingStore);
  private translateService = inject(TranslateService);

  public readonly language = computed<UiLanguage>(() => {
    const saved = this.settingStore.uiLanguage();
    return isUiLanguage(saved)
      ? saved
      : detectUiLanguage(getBrowserLanguages());
  });

  private readonly loadedLanguageSignal = signal<UiLanguage | null>(null);
  /**
   * The language whose texts have been loaded, i.e. the one the UI actually
   * shows. It lags behind `language` while the texts are being fetched. Things
   * that build text outside templates (editor markers) depend on this.
   */
  public readonly loadedLanguage = this.loadedLanguageSignal.asReadonly();

  constructor() {
    effect(() => {
      const language = this.language();
      this.translateService.use(language).subscribe(() => {
        document.documentElement.lang = language;
        this.loadedLanguageSignal.set(language);
      });
    });
  }

  public setLanguage(language: UiLanguage): void {
    this.settingStore.set('uiLanguage', language);
  }

  /** The text for `key` in the loaded language; the key itself if there is none. */
  public translate(key: string, params?: Record<string, unknown>): string {
    return this.translateService.instant(key, params);
  }
}
