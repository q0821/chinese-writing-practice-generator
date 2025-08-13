import { Character, PracticeConfig } from '@/types';
import { CharacterValidator } from '@/utils/characterValidator';
import { LayoutManager } from '@/utils/layoutManager';

/**
 * 應用程式方法擴展
 */
export class AppMethods {
  /**
   * 切換佈局格式
   */
  static async toggleLayout(
    isTraditionalLayout: boolean,
    setTraditionalLayout: (value: boolean) => void,
    practiceSheetContainer: HTMLElement,
    textInput: HTMLTextAreaElement,
    config: PracticeConfig,
    layoutManager: LayoutManager,
    processCharacters: (chars: string[]) => Promise<Character[]>,
    setLoadingState: (loading: boolean) => void,
    updateLayoutToggleButton: () => void
  ): Promise<boolean> {
    // 如果還沒有生成練習表，提示用戶先生成
    if (practiceSheetContainer.children.length === 0) {
      alert('請先產生練習表，再切換格式');
      return isTraditionalLayout;
    }

    try {
      const newLayoutState = !isTraditionalLayout;
      setTraditionalLayout(newLayoutState);
      setLoadingState(true);

      // 重新生成當前字符的練習表
      await this.regenerateCurrentPracticeSheet(
        textInput,
        config,
        practiceSheetContainer,
        layoutManager,
        processCharacters,
        newLayoutState
      );

      updateLayoutToggleButton();
      return newLayoutState;
    } catch (error) {
      console.error('切換格式時發生錯誤:', error);
      // 回滾狀態
      setTraditionalLayout(isTraditionalLayout);
      return isTraditionalLayout;
    } finally {
      setLoadingState(false);
    }
  }

  /**
   * 重新生成當前的練習表
   */
  static async regenerateCurrentPracticeSheet(
    textInput: HTMLTextAreaElement,
    config: PracticeConfig,
    practiceSheetContainer: HTMLElement,
    layoutManager: LayoutManager,
    processCharacters: (chars: string[]) => Promise<Character[]>,
    isTraditionalLayout: boolean
  ): Promise<void> {
    const input = textInput.value.trim();
    if (!input) return;

    const validation = CharacterValidator.validateInput(input);
    if (!validation.isValid) return;

    const characters = await processCharacters(validation.validChars);

    // 清空現有內容
    practiceSheetContainer.innerHTML = '';

    // 建立頁面標題
    const pageTitle = document.createElement('div');
    pageTitle.className = 'page-header';
    pageTitle.innerHTML = `<h1>${config.title}</h1>`;
    practiceSheetContainer.appendChild(pageTitle);

    // 根據格式生成不同的內容
    if (isTraditionalLayout) {
      // 使用傳統格式
      await layoutManager.switchToTraditionalLayout(practiceSheetContainer, characters, config);
    } else {
      // 使用現代格式 - 這部分需要在主應用中處理，因為需要訪問 this.methods
      await layoutManager.switchToModernLayout(practiceSheetContainer, characters, config);
    }
  }

  /**
   * 更新格式切換按鈕文字
   */
  static updateLayoutToggleButton(
    isTraditionalLayout: boolean,
    layoutToggleBtn: HTMLButtonElement
  ): void {
    if (isTraditionalLayout) {
      layoutToggleBtn.textContent = '📋 切換到現代格式';
      layoutToggleBtn.title = '切換到現代九宮格格式';
    } else {
      layoutToggleBtn.textContent = '📜 切換到傳統格式';
      layoutToggleBtn.title = '切換到傳統習字本格式';
    }
  }
}
