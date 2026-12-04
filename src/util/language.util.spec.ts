import { UiLanguage } from '../model/language.model';
import { detectUiLanguage } from './language.util';

describe('detectUiLanguage', () => {
  it.each([
    ['en', UiLanguage.EN],
    ['en-US', UiLanguage.EN],
    ['ja', UiLanguage.JA],
    ['ja-JP', UiLanguage.JA],
    ['zh', UiLanguage.ZH_TW],
    ['zh-TW', UiLanguage.ZH_TW],
    ['zh-Hant', UiLanguage.ZH_TW],
    ['zh-Hant-HK', UiLanguage.ZH_TW],
    ['zh-HK', UiLanguage.ZH_TW],
    ['zh-CN', UiLanguage.EN],
    ['zh-SG', UiLanguage.EN],
    ['zh-Hans', UiLanguage.EN],
    ['zh-Hans-CN', UiLanguage.EN],
    ['fr-FR', UiLanguage.EN],
    ['', UiLanguage.EN],
  ])('maps %s to %s', (tag, expected) => {
    expect(detectUiLanguage([tag])).toBe(expected);
  });

  it('uses the most preferred language that is supported', () => {
    expect(detectUiLanguage(['ja-JP', 'en-US'])).toBe(UiLanguage.JA);
    expect(detectUiLanguage(['en-US', 'ja-JP'])).toBe(UiLanguage.EN);
  });

  it('ignores case and underscores', () => {
    expect(detectUiLanguage(['ZH_tw'])).toBe(UiLanguage.ZH_TW);
  });

  it('falls back to English when there is no language', () => {
    expect(detectUiLanguage([])).toBe(UiLanguage.EN);
  });
});
