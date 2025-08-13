import { PinyinEntry } from '@/types';

/**
 * 台灣注音符號字典
 * 包含100+常用字的注音對照表
 */
export const PINYIN_MAP: Record<string, string> = {
  // 常用字（第一級）
  我: 'ㄨㄛˇ',
  你: 'ㄋㄧˇ',
  他: 'ㄊㄚ',
  她: 'ㄊㄚ',
  的: 'ㄉㄜ˙',
  是: 'ㄕˋ',
  有: 'ㄧㄡˇ',
  在: 'ㄗㄞˋ',
  不: 'ㄅㄨˋ',
  了: 'ㄌㄜ˙',
  和: 'ㄏㄜˊ',
  人: 'ㄖㄣˊ',
  家: 'ㄐㄧㄚ',
  要: 'ㄧㄠˋ',
  會: 'ㄏㄨㄟˋ',
  可: 'ㄎㄜˇ',
  以: 'ㄧˇ',
  來: 'ㄌㄞˊ',
  去: 'ㄑㄩˋ',
  說: 'ㄕㄨㄛ',

  // 台灣相關
  台: 'ㄊㄞˊ',
  灣: 'ㄨㄢ',
  愛: 'ㄞˋ',
  國: 'ㄍㄨㄛˊ',

  // 數字
  一: 'ㄧ',
  二: 'ㄦˋ',
  三: 'ㄙㄢ',
  四: 'ㄙˋ',
  五: 'ㄨˇ',
  六: 'ㄌㄧㄡˋ',
  七: 'ㄑㄧ',
  八: 'ㄅㄚ',
  九: 'ㄐㄧㄡˇ',
  十: 'ㄕˊ',
  百: 'ㄅㄞˇ',
  千: 'ㄑㄧㄢ',
  萬: 'ㄨㄢˋ',

  // 顏色
  紅: 'ㄏㄨㄥˊ',
  黃: 'ㄏㄨㄤˊ',
  綠: 'ㄌㄩˋ',
  藍: 'ㄌㄢˊ',
  白: 'ㄅㄞˊ',
  黑: 'ㄏㄟ',
  紫: 'ㄗˇ',
  橘: 'ㄐㄩˊ',
  粉: 'ㄈㄣˇ',
  灰: 'ㄏㄨㄟ',

  // 動物
  狗: 'ㄍㄡˇ',
  貓: 'ㄇㄠ',
  鳥: 'ㄋㄧㄠˇ',
  魚: 'ㄩˊ',
  豬: 'ㄓㄨ',
  牛: 'ㄋㄧㄡˊ',
  羊: 'ㄧㄤˊ',
  馬: 'ㄇㄚˇ',
  雞: 'ㄐㄧ',
  鴨: 'ㄧㄚ',

  // 自然
  山: 'ㄕㄢ',
  水: 'ㄕㄨㄟˇ',
  火: 'ㄏㄨㄛˇ',
  土: 'ㄊㄨˇ',
  木: 'ㄇㄨˋ',
  金: 'ㄐㄧㄣ',
  石: 'ㄕˊ',
  風: 'ㄈㄥ',
  雨: 'ㄧㄩˇ',
  雪: 'ㄒㄩㄝˇ',

  // 季節與時間
  春: 'ㄔㄨㄣ',
  夏: 'ㄒㄧㄚˋ',
  秋: 'ㄑㄧㄡ',
  冬: 'ㄉㄨㄥ',
  天: 'ㄊㄧㄢ',
  日: 'ㄖˋ',
  月: 'ㄩㄝˋ',
  年: 'ㄋㄧㄢˊ',
  今: 'ㄐㄧㄣ',
  明: 'ㄇㄧㄥˊ',

  // 身體部位
  手: 'ㄕㄡˇ',
  腳: 'ㄐㄧㄠˇ',
  頭: 'ㄊㄡˊ',
  眼: 'ㄧㄢˇ',
  鼻: 'ㄅㄧˊ',
  口: 'ㄎㄡˇ',
  耳: 'ㄦˇ',
  心: 'ㄒㄧㄣ',

  // 食物
  飯: 'ㄈㄢˋ',
  麵: 'ㄇㄧㄢˋ',
  肉: 'ㄖㄡˋ',
  菜: 'ㄘㄞˋ',
  蛋: 'ㄉㄢˋ',
  米: 'ㄇㄧˇ',
  茶: 'ㄔㄚˊ',
  奶: 'ㄋㄞˇ',

  // 學校相關
  學: 'ㄒㄩㄝˊ',
  校: 'ㄒㄧㄠˋ',
  老: 'ㄌㄠˇ',
  師: 'ㄕ',
  同: 'ㄊㄨㄥˊ',
  生: 'ㄕㄥ',
  書: 'ㄕㄨ',
  讀: 'ㄉㄨˊ',
  寫: 'ㄒㄧㄝˇ',
  字: 'ㄗˋ',

  // 動作
  看: 'ㄎㄢˋ',
  聽: 'ㄊㄧㄥ',
  吃: 'ㄔ',
  喝: 'ㄏㄜ',
  睡: 'ㄕㄨㄟˋ',
  走: 'ㄗㄡˇ',
  跑: 'ㄆㄠˇ',
  跳: 'ㄊㄧㄠˋ',
  笑: 'ㄒㄧㄠˋ',
  哭: 'ㄎㄨ'
};

/**
 * 破音字字典
 * 包含一字多音的情況
 */
export const POLYPHONE_MAP: PinyinEntry[] = [
  {
    char: '得',
    pinyin: 'ㄉㄜˊ',
    isPolyphone: true,
    alternativePinyin: ['ㄉㄜˊ', 'ㄉㄟˇ', 'ㄉㄜ˙']
  },
  {
    char: '的',
    pinyin: 'ㄉㄜ˙',
    isPolyphone: true,
    alternativePinyin: ['ㄉㄜ˙', 'ㄉㄧˊ']
  },
  {
    char: '了',
    pinyin: 'ㄌㄜ˙',
    isPolyphone: true,
    alternativePinyin: ['ㄌㄜ˙', 'ㄌㄧㄠˇ']
  },
  {
    char: '還',
    pinyin: 'ㄏㄞˊ',
    isPolyphone: true,
    alternativePinyin: ['ㄏㄞˊ', 'ㄏㄨㄢˊ']
  },
  {
    char: '行',
    pinyin: 'ㄒㄧㄥˊ',
    isPolyphone: true,
    alternativePinyin: ['ㄒㄧㄥˊ', 'ㄏㄤˊ', 'ㄏㄧㄥˋ']
  }
];

/**
 * 取得字符的注音
 * @param char 中文字符
 * @returns 注音符號，如果找不到則返回空字串
 */
export function getPinyin(char: string): string {
  return PINYIN_MAP[char] || '';
}

/**
 * 檢查是否為破音字
 * @param char 中文字符
 * @returns 是否為破音字
 */
export function isPolyphone(char: string): boolean {
  return POLYPHONE_MAP.some(entry => entry.char === char);
}

/**
 * 取得破音字的所有讀音
 * @param char 中文字符
 * @returns 所有可能的注音，如果不是破音字則返回空陣列
 */
export function getPolyphonePinyin(char: string): string[] {
  const entry = POLYPHONE_MAP.find(entry => entry.char === char);
  return entry?.alternativePinyin || [];
}
