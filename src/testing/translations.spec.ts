import { TRANSLATIONS } from './translate-testing';

type Tree = { [key: string]: string | Tree };

function flatten(tree: Tree, prefix = ''): Record<string, string> {
  return Object.entries(tree).reduce<Record<string, string>>(
    (all, [key, value]) =>
      typeof value === 'string'
        ? { ...all, [prefix + key]: value }
        : { ...all, ...flatten(value, `${prefix}${key}.`) },
    {},
  );
}

const flat = Object.fromEntries(
  Object.entries(TRANSLATIONS).map(([lang, tree]) => [
    lang,
    flatten(tree as Tree),
  ]),
);
const params = (text: string) =>
  [...text.matchAll(/{{\s*(\w+)\s*}}/g)].map((m) => m[1]).sort();

// Characters that exist only in Simplified Chinese (or are written
// differently from the Traditional form used in Taiwan).
const SIMPLIFIED_ONLY =
  /[们这个来过让对开关择选设显绑动数务录储载编辑错误检测当时无间觉见机体为从应与庆产会么书头买卖红总网语页点击击确认请资讯软线连终库写问题进别录区单]/;
const MAINLAND_WORDS = /视频|缓存|信息|服务器|软件|默认|文件夹|设置/;

describe('translations', () => {
  const languages = Object.keys(flat);

  it('has English, Traditional Chinese and Japanese', () => {
    expect(languages.sort()).toEqual(['en', 'ja', 'zh-TW']);
  });

  it.each(['zh-TW', 'ja'])('has exactly the keys of English in %s', (lang) => {
    expect(Object.keys(flat[lang]).sort()).toEqual(Object.keys(flat.en).sort());
  });

  it.each(['en', 'zh-TW', 'ja'])('has no empty text in %s', (lang) => {
    const empty = Object.entries(flat[lang]).filter(([, t]) => !t.trim());
    expect(empty).toEqual([]);
  });

  it.each(['zh-TW', 'ja'])(
    'uses the same placeholders as English in %s',
    (lang) => {
      for (const [key, text] of Object.entries(flat.en)) {
        expect({ key, params: params(flat[lang][key]) }).toEqual({
          key,
          params: params(text),
        });
      }
    },
  );

  it('has no Simplified Chinese characters or mainland wording in zh-TW', () => {
    const bad = Object.entries(flat['zh-TW']).filter(
      ([, t]) => SIMPLIFIED_ONLY.test(t) || MAINLAND_WORDS.test(t),
    );
    expect(bad).toEqual([]);
  });

  it('has the TCCL reference link of each language in the information dialog', () => {
    expect(flat.en['information.language.referenceUrl']).toContain('/blog/');
    expect(flat['zh-TW']['information.language.referenceUrl']).toContain(
      '/blog-zh-tw/',
    );
    expect(flat.ja['information.language.referenceUrl']).toContain('/blog-ja/');
  });
});
