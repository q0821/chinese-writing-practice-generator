import { ValidationResult } from '@/types';

/**
 * 字符驗證工具類
 * 處理中文字符的過濾、驗證和去重
 */
export class CharacterValidator {
  /**
   * 中文字符正則表達式
   * 包含基本中文字符範圍 (U+4E00-U+9FFF)
   */
  private static readonly CHINESE_REGEX = /[\u4e00-\u9fff]/g;

  /**
   * 過濾出中文字符
   * @param input 輸入字串
   * @returns 中文字符陣列
   */
  static filterChinese(input: string): string[] {
    if (!input || typeof input !== 'string') {
      return [];
    }

    const matches = input.match(this.CHINESE_REGEX);
    return matches || [];
  }

  /**
   * 移除重複字符
   * @param chars 字符陣列
   * @returns 去重後的字符陣列
   */
  static removeDuplicates(chars: string[]): string[] {
    return [...new Set(chars)];
  }

  /**
   * 驗證輸入並返回處理結果
   * @param input 用戶輸入的字串
   * @param maxLength 最大字符數量限制（預設100）
   * @returns 驗證結果
   */
  static validateInput(input: string, maxLength: number = 100): ValidationResult {
    // 檢查空輸入
    if (!input || input.trim().length === 0) {
      return {
        isValid: false,
        validChars: [],
        errorMessage: '請輸入要練習的文字'
      };
    }

    // 過濾中文字符
    const chineseChars = this.filterChinese(input);

    // 檢查是否有中文字符
    if (chineseChars.length === 0) {
      return {
        isValid: false,
        validChars: [],
        errorMessage: '請輸入中文字符'
      };
    }

    // 去除重複
    const uniqueChars = this.removeDuplicates(chineseChars);

    // 檢查字符數量限制
    if (uniqueChars.length > maxLength) {
      return {
        isValid: false,
        validChars: uniqueChars.slice(0, maxLength),
        errorMessage: `字符數量不能超過 ${maxLength} 個，已自動截取前 ${maxLength} 個字符`
      };
    }

    // 驗證成功
    return {
      isValid: true,
      validChars: uniqueChars
    };
  }

  /**
   * 檢查字符是否為中文
   * @param char 單個字符
   * @returns 是否為中文字符
   */
  static isChinese(char: string): boolean {
    return this.CHINESE_REGEX.test(char);
  }

  /**
   * 格式化字符列表為顯示字串
   * @param chars 字符陣列
   * @param separator 分隔符（預設為空格）
   * @returns 格式化後的字串
   */
  static formatCharsForDisplay(chars: string[], separator: string = ' '): string {
    return chars.join(separator);
  }

  /**
   * 計算字符統計資訊
   * @param chars 字符陣列
   * @returns 統計資訊
   */
  static getCharacterStats(chars: string[]): {
    total: number;
    unique: number;
    duplicates: number;
  } {
    const unique = this.removeDuplicates(chars);
    return {
      total: chars.length,
      unique: unique.length,
      duplicates: chars.length - unique.length
    };
  }

  /**
   * 檢查字符是否在常用字範圍內
   * 基於 Unicode 範圍判斷是否為常用中文字符
   * @param char 字符
   * @returns 是否為常用字符
   */
  static isCommonCharacter(char: string): boolean {
    if (!this.isChinese(char)) return false;

    const codePoint = char.codePointAt(0);
    if (!codePoint) return false;

    // 常用中文字符主要範圍
    // CJK Unified Ideographs (U+4E00-U+9FFF)
    // 更精確的常用字判斷可以根據字頻表進行調整
    return codePoint >= 0x4e00 && codePoint <= 0x9fff;
  }
}
