import { Character, EventHandler, STORAGE_KEYS } from '@/types';
import { getPinyin, isPolyphone, getPolyphonePinyin } from '@/data/pinyinMap';

/**
 * 注音編輯器類
 * 負責處理注音的顯示、編輯和管理
 */
export class PinyinEditor {
  private customPinyinMap: Map<string, string>;
  private container: HTMLElement | null = null;

  constructor() {
    this.customPinyinMap = new Map();
    this.loadCustomPinyin();
  }

  /**
   * 初始化編輯器
   * @param container 容器元素
   */
  init(container: HTMLElement): void {
    this.container = container;
  }

  /**
   * 取得字符的注音（優先使用自訂注音）
   * @param char 中文字符
   * @returns 注音符號
   */
  getPinyinForChar(char: string): string {
    // 優先使用使用者自訂的注音
    const customPinyin = this.customPinyinMap.get(char);
    if (customPinyin) {
      return customPinyin;
    }

    // 使用預設注音字典
    return getPinyin(char) || '';
  }

  /**
   * 設定字符的自訂注音
   * @param char 中文字符
   * @param pinyin 注音符號
   */
  setCustomPinyin(char: string, pinyin: string): void {
    this.customPinyinMap.set(char, pinyin);
    this.saveCustomPinyin();
  }

  /**
   * 移除字符的自訂注音
   * @param char 中文字符
   */
  removeCustomPinyin(char: string): void {
    this.customPinyinMap.delete(char);
    this.saveCustomPinyin();
  }

  /**
   * 檢查字符是否有自訂注音
   * @param char 中文字符
   * @returns 是否有自訂注音
   */
  hasCustomPinyin(char: string): boolean {
    return this.customPinyinMap.has(char);
  }

  /**
   * 建立可編輯的注音元素
   * @param char 中文字符
   * @param onEdit 編輯回調函數
   * @returns HTML 元素
   */
  createEditablePinyinElement(char: string, onEdit?: EventHandler): HTMLElement {
    const pinyin = this.getPinyinForChar(char);
    const isCustom = this.hasCustomPinyin(char);
    const isPolyphoneChar = isPolyphone(char);

    const element = document.createElement('div');
    element.className = `pinyin-editor ${isCustom ? 'custom' : ''} ${isPolyphoneChar ? 'polyphone' : ''}`;
    element.setAttribute('data-char', char);
    element.setAttribute('data-pinyin', pinyin);
    element.textContent = pinyin;
    element.title = this.getPinyinTooltip(char, pinyin, isCustom, isPolyphoneChar);

    // 添加點擊編輯功能
    element.addEventListener('click', event => {
      event.preventDefault();
      this.openEditDialog(char, pinyin, element);
      onEdit?.(event);
    });

    // 添加鍵盤支援
    element.tabIndex = 0;
    element.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        this.openEditDialog(char, pinyin, element);
        onEdit?.(event);
      }
    });

    return element;
  }

  /**
   * 開啟注音編輯對話框
   * @param char 字符
   * @param currentPinyin 當前注音
   * @param element 對應的DOM元素
   */
  private openEditDialog(char: string, currentPinyin: string, element: HTMLElement): void {
    const isPolyphoneChar = isPolyphone(char);
    let dialogMessage = `請輸入「${char}」的正確注音：`;

    // 如果是破音字，顯示可選項
    if (isPolyphoneChar) {
      const alternatives = getPolyphonePinyin(char);
      if (alternatives.length > 0) {
        dialogMessage += `\n\n可選讀音：${alternatives.join('、')}`;
      }
    }

    const newPinyin = prompt(dialogMessage, currentPinyin);

    if (newPinyin !== null && newPinyin.trim() !== '') {
      const trimmedPinyin = newPinyin.trim();

      // 驗證注音格式（簡單驗證，可以根據需要擴展）
      if (this.isValidPinyin(trimmedPinyin)) {
        this.setCustomPinyin(char, trimmedPinyin);
        this.updatePinyinElement(element, char, trimmedPinyin);

        // 觸發自訂事件
        this.dispatchPinyinUpdateEvent(char, trimmedPinyin);
      } else {
        alert('注音格式不正確，請重新輸入');
      }
    }
  }

  /**
   * 驗證注音格式
   * @param pinyin 注音字串
   * @returns 是否為有效格式
   */
  private isValidPinyin(pinyin: string): boolean {
    // 台灣注音符號 Unicode 範圍檢查
    const pinyinRegex = /^[ㄅ-ㄩˊˇˋ˙]+$/;
    return pinyinRegex.test(pinyin) && pinyin.length > 0;
  }

  /**
   * 更新注音元素
   * @param element DOM元素
   * @param char 字符
   * @param pinyin 新注音
   */
  private updatePinyinElement(element: HTMLElement, char: string, pinyin: string): void {
    element.textContent = pinyin;
    element.setAttribute('data-pinyin', pinyin);
    element.classList.add('custom');
    element.title = this.getPinyinTooltip(char, pinyin, true, isPolyphone(char));
  }

  /**
   * 取得注音提示文字
   * @param char 字符
   * @param pinyin 注音
   * @param isCustom 是否為自訂注音
   * @param isPolyphoneChar 是否為破音字
   * @returns 提示文字
   */
  private getPinyinTooltip(
    char: string,
    pinyin: string,
    isCustom: boolean,
    isPolyphoneChar: boolean
  ): string {
    let tooltip = `${char}：${pinyin}`;

    if (isCustom) {
      tooltip += ' (自訂注音)';
    }

    if (isPolyphoneChar) {
      tooltip += ' (破音字)';
    }

    tooltip += '\n點擊可編輯注音';

    return tooltip;
  }

  /**
   * 觸發注音更新事件
   * @param char 字符
   * @param pinyin 新注音
   */
  private dispatchPinyinUpdateEvent(char: string, pinyin: string): void {
    if (this.container) {
      const event = new CustomEvent('pinyinUpdated', {
        detail: { char, pinyin },
        bubbles: true
      });
      this.container.dispatchEvent(event);
    }
  }

  /**
   * 從本地儲存載入自訂注音
   */
  private loadCustomPinyin(): void {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CUSTOM_PINYIN);
      if (saved) {
        const data = JSON.parse(saved);
        this.customPinyinMap = new Map(Object.entries(data));
      }
    } catch (error) {
      console.warn('載入自訂注音失敗:', error);
      this.customPinyinMap = new Map();
    }
  }

  /**
   * 儲存自訂注音到本地儲存
   */
  private saveCustomPinyin(): void {
    try {
      const data = Object.fromEntries(this.customPinyinMap);
      localStorage.setItem(STORAGE_KEYS.CUSTOM_PINYIN, JSON.stringify(data));
    } catch (error) {
      console.warn('儲存自訂注音失敗:', error);
    }
  }

  /**
   * 重置所有自訂注音
   */
  resetCustomPinyin(): void {
    this.customPinyinMap.clear();
    localStorage.removeItem(STORAGE_KEYS.CUSTOM_PINYIN);
  }

  /**
   * 匯出自訂注音資料
   * @returns 自訂注音物件
   */
  exportCustomPinyin(): Record<string, string> {
    return Object.fromEntries(this.customPinyinMap);
  }

  /**
   * 匯入自訂注音資料
   * @param data 注音資料物件
   */
  importCustomPinyin(data: Record<string, string>): void {
    try {
      // 驗證資料格式
      for (const [char, pinyin] of Object.entries(data)) {
        if (typeof char !== 'string' || typeof pinyin !== 'string') {
          throw new Error('資料格式錯誤');
        }
        if (!this.isValidPinyin(pinyin)) {
          throw new Error(`「${char}」的注音格式不正確：${pinyin}`);
        }
      }

      // 匯入資料
      this.customPinyinMap = new Map(Object.entries(data));
      this.saveCustomPinyin();
    } catch (error) {
      console.error('匯入自訂注音失敗:', error);
      throw error;
    }
  }
}
