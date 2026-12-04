import { TestBed } from '@angular/core/testing';
import { UiLanguage } from '../model/language.model';
import { SettingStore } from '../store/setting.store';
import { LanguageService } from './language.service';

describe('LanguageService', () => {
  const browser = (...languages: string[]) => {
    jest.spyOn(window.navigator, 'languages', 'get').mockReturnValue(languages);
  };
  const create = () => {
    const service = TestBed.inject(LanguageService);
    TestBed.tick();
    return service;
  };

  beforeEach(() => {
    localStorage.clear();
    document.documentElement.lang = '';
  });

  it('follows the browser when nothing is saved', () => {
    browser('ja-JP');
    expect(create().language()).toBe(UiLanguage.JA);
  });

  it('prefers the saved language over the browser', () => {
    browser('ja-JP');
    localStorage.setItem('setting', JSON.stringify({ uiLanguage: 'zh-TW' }));
    expect(create().language()).toBe(UiLanguage.ZH_TW);
  });

  it('ignores a saved language that is not supported', () => {
    browser('ja-JP');
    localStorage.setItem('setting', JSON.stringify({ uiLanguage: 'fr' }));
    expect(create().language()).toBe(UiLanguage.JA);
  });

  it('sets the page language and the texts when the language changes', () => {
    browser('en-US');
    const service = create();
    expect(document.documentElement.lang).toBe('en');
    expect(service.translate('toolbar.settings')).toBe('Settings');
    service.setLanguage(UiLanguage.ZH_TW);
    TestBed.tick();
    expect(document.documentElement.lang).toBe('zh-TW');
    expect(service.loadedLanguage()).toBe(UiLanguage.ZH_TW);
    expect(service.translate('toolbar.settings')).toBe('設定');
  });

  it('stores the chosen language in the setting', () => {
    browser('en-US');
    create().setLanguage(UiLanguage.JA);
    expect(TestBed.inject(SettingStore).uiLanguage()).toBe('ja');
  });
});
