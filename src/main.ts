/**
 * 中文寫字練習產生器 - 主應用程式入口
 */

import './styles/globals.scss';
import './components/PinyinEditor/PinyinEditor.scss';
import './components/PracticeGrid/PracticeGrid.scss';
import './components/StrokeAnimation/StrokeAnimation.scss';
import './components/PrintLayout/PrintLayout.scss';
import './components/PrintLayout/PrintLayoutManager.scss';

import { CharacterValidator } from '@/utils/characterValidator';
import { PinyinEditor } from '@/components/PinyinEditor/PinyinEditor';
import { PracticeGrid } from '@/components/PracticeGrid/PracticeGrid';
import { StrokeAnimation } from '@/components/StrokeAnimation/StrokeAnimation';
import { PrintLayoutManager } from '@/components/PrintLayout/PrintLayoutManager';
import { Character, PracticeConfig, TraceMode, DEFAULT_CONFIG } from '@/types';

/**
 * 主應用程式類
 */
class ChineseWritingPracticeApp {
  private config: PracticeConfig;
  private pinyinEditor: PinyinEditor;
  private strokeAnimation: StrokeAnimation;
  private printLayoutManager: PrintLayoutManager;
  private printLayoutContainer: HTMLElement | null = null;

  // 單字練習模式狀態
  private practiceCharacters: Character[] = [];
  private currentPracticeIndex: number = 0;

  // DOM 元素
  private textInput: HTMLTextAreaElement;
  private titleInput: HTMLInputElement;
  private gridCountInput: HTMLInputElement;
  private traceModeSelect: HTMLSelectElement;
  private generateBtn: HTMLButtonElement;
  private practiceSheetContainer: HTMLElement;
  private printBtn: HTMLButtonElement;

  constructor() {
    this.config = { ...DEFAULT_CONFIG };
    this.pinyinEditor = new PinyinEditor();
    this.strokeAnimation = new StrokeAnimation();
    this.printLayoutManager = new PrintLayoutManager();

    this.initializeElements();
    this.bindEvents();
    this.loadUserPreferences();
  }

  private initializeElements(): void {
    this.textInput = this.getElement('#text-input') as HTMLTextAreaElement;
    this.titleInput = this.getElement('#practice-title') as HTMLInputElement;
    this.gridCountInput = this.getElement('#grid-count') as HTMLInputElement;
    this.traceModeSelect = this.getElement('#trace-mode') as HTMLSelectElement;
    this.generateBtn = this.getElement('#generate-btn') as HTMLButtonElement;
    this.practiceSheetContainer = this.getElement('#practice-sheet') as HTMLElement;
    this.printBtn = this.getElement('#print-btn') as HTMLButtonElement;

    this.pinyinEditor.init(this.practiceSheetContainer);
  }

  private bindEvents(): void {
    this.textInput.addEventListener('input', () => this.validateInput());
    this.titleInput.addEventListener('input', () => this.updateConfig({ title: this.titleInput.value }));
    this.gridCountInput.addEventListener('change', () => this.updateConfig({ gridCount: parseInt(this.gridCountInput.value, 10) }));
    this.traceModeSelect.addEventListener('change', () => this.updateConfig({ traceMode: this.traceModeSelect.value as TraceMode }));

    this.generateBtn.addEventListener('click', () => this.generatePracticeSheet());
    this.printBtn.addEventListener('click', () => this.printPracticeSheet());

    window.addEventListener('beforeprint', () => this.prepareForPrint());
    window.addEventListener('afterprint', () => this.restoreAfterPrint());
  }

  private getElement(selector: string): HTMLElement {
    const element = document.querySelector(selector) as HTMLElement;
    if (!element) throw new Error(`Element not found: ${selector}`);
    return element;
  }

  private validateInput(): void {
    const validation = CharacterValidator.validateInput(this.textInput.value);
    const errorContainer = this.textInput.parentElement?.querySelector('.error-message');
    if (errorContainer) errorContainer.remove();

    if (!validation.isValid && validation.errorMessage) {
      const errorDiv = document.createElement('div');
      errorDiv.className = 'error-message';
      errorDiv.textContent = validation.errorMessage;
      this.textInput.parentElement?.appendChild(errorDiv);
      this.generateBtn.disabled = true;
    } else {
      this.generateBtn.disabled = false;
    }
  }

  private async generatePracticeSheet(): Promise<void> {
    const input = this.textInput.value.trim();
    if (!input) {
      alert('請輸入要練習的文字');
      return;
    }
    const validation = CharacterValidator.validateInput(input);
    if (!validation.isValid) {
      alert(validation.errorMessage || '輸入無效');
      return;
    }

    this.setLoadingState(true);
    try {
      this.practiceCharacters = await this.processCharacters(validation.validChars);
      this.currentPracticeIndex = 0;

      this.setupSingleCharPracticeUI();
      await this.renderCurrentPracticeChar();

      await this.preparePrintLayout(this.practiceCharacters);

      this.practiceSheetContainer.classList.remove('hidden');
      this.printBtn.classList.remove('hidden');
    } catch (error) {
      console.error('生成練習表時發生錯誤:', error);
      alert('生成練習表時發生錯誤，請稍後再試');
    } finally {
      this.setLoadingState(false);
    }
  }

  private setupSingleCharPracticeUI(): void {
    this.practiceSheetContainer.innerHTML = `
      <div class="single-char-practice-container">
        <div class="practice-header">
          <h2 id="practice-char-pinyin"></h2>
          <span id="practice-char-counter"></span>
        </div>
        <div id="single-char-target" class="practice-target"></div>
        <div class="practice-controls">
          <div class="quiz-nav-controls">
            <button id="practice-prev-btn" title="上一個字">上一個</button>
            <button id="practice-reset-btn" title="練習筆順">練習筆順</button>
            <button id="practice-next-btn" title="下一個字">下一個</button>
          </div>
          <div id="practice-animation-controls" class="animation-controls"></div>
        </div>
      </div>
    `;

    this.getElement('#practice-prev-btn').addEventListener('click', () => this.navigateToPracticeChar(-1));
    this.getElement('#practice-next-btn').addEventListener('click', () => this.navigateToPracticeChar(1));
    this.getElement('#practice-reset-btn').addEventListener('click', () => this.renderCurrentPracticeChar());
  }

  private async navigateToPracticeChar(direction: number): Promise<void> {
    const newIndex = this.currentPracticeIndex + direction;
    if (newIndex >= 0 && newIndex < this.practiceCharacters.length) {
      this.currentPracticeIndex = newIndex;
      await this.renderCurrentPracticeChar();
    }
  }

  private async renderCurrentPracticeChar(): Promise<void> {
    if (this.practiceCharacters.length === 0) return;

    const character = this.practiceCharacters[this.currentPracticeIndex];
    const target = this.getElement('#single-char-target');
    const pinyinLabel = this.getElement('#practice-char-pinyin') as HTMLHeadingElement;
    const counterLabel = this.getElement('#practice-char-counter') as HTMLSpanElement;
    const animationControlsContainer = this.getElement('#practice-animation-controls');

    pinyinLabel.textContent = character.pinyin || '';
    counterLabel.textContent = `${this.currentPracticeIndex + 1} / ${this.practiceCharacters.length}`;

    animationControlsContainer.innerHTML = '';

    if (character.hasStrokeOrder) {
      const writer = await this.strokeAnimation.createQuiz(character.char, target);
      if (writer) {
        this.strokeAnimation.createAnimationControls(animationControlsContainer, writer);
      }
    } else {
      target.innerHTML = `<div class="no-stroke-data">「${character.char}」<br>暫無筆順資料</div>`;
    }

    (this.getElement('#practice-prev-btn') as HTMLButtonElement).disabled = this.currentPracticeIndex === 0;
    (this.getElement('#practice-next-btn') as HTMLButtonElement).disabled = this.currentPracticeIndex === this.practiceCharacters.length - 1;
  }

  private async processCharacters(chars: string[]): Promise<Character[]> {
    const characters: Character[] = [];
    for (const char of chars) {
      const pinyin = this.pinyinEditor.getPinyinForChar(char);
      const hasStrokeOrder = await this.strokeAnimation.hasStrokeOrderData(char);
      characters.push({ char, pinyin, hasStrokeOrder });
    }
    return characters;
  }

  private setLoadingState(loading: boolean): void {
    this.generateBtn.disabled = loading;
    this.generateBtn.textContent = loading ? '產生中...' : '🎨 產生練習';
  }

  private printPracticeSheet(): void {
    window.print();
  }

  private updateConfig(newConfig: Partial<PracticeConfig>) {
    this.config = { ...this.config, ...newConfig };
    this.saveUserPreferences();
  }

  private loadUserPreferences(): void {
    try {
      const saved = localStorage.getItem('practice-config');
      if (saved) {
        const savedConfig = JSON.parse(saved);
        this.config = { ...DEFAULT_CONFIG, ...savedConfig };
        this.titleInput.value = this.config.title;
        this.gridCountInput.value = this.config.gridCount.toString();
        this.traceModeSelect.value = this.config.traceMode;
      }
    } catch (error) {
      console.warn('載入用戶偏好失敗:', error);
    }
  }

  private saveUserPreferences(): void {
    try {
      localStorage.setItem('practice-config', JSON.stringify(this.config));
    } catch (error) {
      console.warn('儲存用戶偏好失敗:', error);
    }
  }

  private async preparePrintLayout(characters: Character[]): Promise<void> {
    if (this.printLayoutContainer) this.printLayoutContainer.remove();
    this.printLayoutContainer = document.createElement('div');
    this.printLayoutContainer.className = 'print-only-container';
    await this.printLayoutManager.init(this.printLayoutContainer, characters, this.config);
    document.body.insertBefore(this.printLayoutContainer, document.body.firstChild);
  }

  private prepareForPrint(): void {
    if (this.printLayoutContainer) {
      this.practiceSheetContainer.style.display = 'none';
      this.printBtn.classList.add('hidden');
      this.getElement('.action-buttons').style.display = 'none';
      this.printLayoutContainer.style.display = 'block';
    }
  }

  private restoreAfterPrint(): void {
    if (this.printLayoutContainer) {
      this.practiceSheetContainer.style.display = 'block';
      this.printBtn.classList.remove('hidden');
      this.getElement('.action-buttons').style.display = 'flex';
      this.printLayoutContainer.style.display = 'none';
    }
  }
}

// 當 DOM 準備完成時初始化應用程式
document.addEventListener('DOMContentLoaded', () => {
  new ChineseWritingPracticeApp();
});

// 錯誤處理
window.addEventListener('error', e => {
  console.error('應用程式錯誤:', e.error);
});

window.addEventListener('unhandledrejection', e => {
  console.error('未處理的 Promise 拒絕:', e.reason);
});
