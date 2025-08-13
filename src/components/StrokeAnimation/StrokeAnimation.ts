import { WriterConfig, DEFAULT_WRITER_CONFIG } from '@/types';

// HanziWriter 類型聲明
declare global {
  interface Window {
    HanziWriter: any;
  }
}

/**
 * 筆順動畫類
 * 整合 HanziWriter 提供中文字筆順動畫功能
 */
export class StrokeAnimation {
  private writers: Map<string, any>;
  private config: WriterConfig;
  private isLoaded: boolean = false;

  constructor(config: WriterConfig = DEFAULT_WRITER_CONFIG) {
    this.writers = new Map();
    this.config = { ...DEFAULT_WRITER_CONFIG, ...config };
    this.loadHanziWriter();
  }

  /**
   * 載入 HanziWriter 庫
   */
  private async loadHanziWriter(): Promise<void> {
    if (this.isLoaded || window.HanziWriter) {
      this.isLoaded = true;
      return;
    }

    try {
      // 動態載入 HanziWriter
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/hanzi-writer@3.5.0/dist/hanzi-writer.min.js';
      script.async = true;

      await new Promise<void>((resolve, reject) => {
        script.onload = () => {
          this.isLoaded = true;
          resolve();
        };
        script.onerror = () => {
          reject(new Error('Failed to load HanziWriter'));
        };
        document.head.appendChild(script);
      });

      console.log('HanziWriter loaded successfully');
    } catch (error) {
      console.error('Failed to load HanziWriter:', error);
      throw error;
    }
  }

  /**
   * 建立字符的筆順動畫
   * @param char 中文字符
   * @param container 容器元素
   * @returns Promise<boolean> 是否成功建立
   */
  async createWriter(char: string, container: HTMLElement): Promise<boolean> {
    try {
      // 確保 HanziWriter 已載入
      await this.loadHanziWriter();

      if (!window.HanziWriter) {
        throw new Error('HanziWriter is not available');
      }

      // 清空容器
      container.innerHTML = '';

      // 建立控制按鈕
      this.createControlButtons(char, container);

      // 建立 HanziWriter 畫布容器
      const canvasContainer = document.createElement('div');
      canvasContainer.className = 'hanzi-writer-canvas';
      container.appendChild(canvasContainer);

      // 建立 HanziWriter 實例
      const writer = window.HanziWriter.create(canvasContainer, char, {
        width: this.config.width,
        height: this.config.height,
        strokeAnimationSpeed: this.config.strokeAnimationSpeed,
        delayBetweenStrokes: this.config.delayBetweenStrokes,
        strokeColor: this.config.strokeColor,
        radicalColor: this.config.radicalColor,
        showOutline: this.config.showOutline,
        showCharacter: false, // 初始不顯示字符
        // 添加事件處理器
        onLoadCharDataSuccess: () => {
          this.onWriterReady(char, container);
        },
        onLoadCharDataError: () => {
          this.onWriterError(char, container);
        }
      });

      // 儲存 writer 實例
      this.writers.set(char, writer);

      return true;
    } catch (error) {
      console.error(`Failed to create writer for ${char}:`, error);
      this.showErrorMessage(container, char);
      return false;
    }
  }

  /**
   * 建立可互動的習字測驗
   * @param char 中文字符
   * @param container 容器元素
   */
  async createQuiz(char: string, container: HTMLElement): Promise<any> {
    try {
      await this.loadHanziWriter();

      if (!window.HanziWriter) {
        throw new Error('HanziWriter is not available');
      }

      container.innerHTML = ''; // 清空容器

      const writer = window.HanziWriter.create(container, char, {
        width: 300,
        height: 300,
        padding: 20,
        showOutline: true,
        strokeAnimationSpeed: 1,
        delayBetweenStrokes: 200,
        strokeColor: '#555',
        radicalColor: '#168F16',
        highlightColor: '#AAF',
        outlineColor: '#DDD',
        drawingColor: '#333',
      });

      this.writers.set(`quiz-${char}`, writer);
      writer.quiz();
      return writer; // 返回 writer 實例
    } catch (error) {
      console.error(`Failed to create quiz for ${char}:`, error);
      this.showErrorMessage(container, char);
      return null;
    }
  }

  /**
   * 建立動畫控制按鈕並附加到指定容器
   * @param controlsContainer 按鈕的容器元素
   * @param writer 要控制的 HanziWriter 實例
   */
  public createAnimationControls(controlsContainer: HTMLElement, writer: any): void {
    controlsContainer.innerHTML = ''; // 清空舊按鈕

    const animateBtn = document.createElement('button');
    animateBtn.textContent = '查看筆順';
    animateBtn.className = 'control-btn animate-btn';
    animateBtn.onclick = () => writer.animateCharacter();

    controlsContainer.appendChild(animateBtn);
  }

  /**
   * 播放筆順動畫
   * @param char 字符
   */
  async animateCharacter(char: string): Promise<void> {
    const writer = this.writers.get(char);
    if (!writer) {
      console.warn(`No writer found for character: ${char}`);
      return;
    }

    try {
      await writer.animateCharacter();
    } catch (error) {
      console.error(`Failed to animate character ${char}:`, error);
    }
  }

  /**
   * 顯示完整字符
   * @param char 字符
   */
  showCharacter(char: string): void {
    const writer = this.writers.get(char);
    if (!writer) return;

    try {
      writer.showCharacter();
    } catch (error) {
      console.error(`Failed to show character ${char}:`, error);
    }
  }

  /**
   * 隱藏字符（只顯示輪廓）
   * @param char 字符
   */
  hideCharacter(char: string): void {
    const writer = this.writers.get(char);
    if (!writer) return;

    try {
      writer.hideCharacter();
    } catch (error) {
      console.error(`Failed to hide character ${char}:`, error);
    }
  }

  /**
   * 重置字符到初始狀態
   * @param char 字符
   */
  resetCharacter(char: string): void {
    const writer = this.writers.get(char);
    if (!writer) return;

    try {
      writer.hideCharacter();
      // 可以添加其他重置邏輯
    } catch (error) {
      console.error(`Failed to reset character ${char}:`, error);
    }
  }

  /**
   * 檢查字符是否有筆順資料
   * @param char 字符
   * @returns Promise<boolean>
   */
  async hasStrokeOrderData(char: string): Promise<boolean> {
    try {
      await this.loadHanziWriter();

      if (!window.HanziWriter) {
        return false;
      }

      // 嘗試載入字符資料來檢查是否存在
      return new Promise<boolean>(resolve => {
        const tempContainer = document.createElement('div');
        tempContainer.style.display = 'none';
        document.body.appendChild(tempContainer);

        try {
          window.HanziWriter.create(tempContainer, char, {
            width: 50,
            height: 50,
            onLoadCharDataSuccess: () => {
              document.body.removeChild(tempContainer);
              resolve(true);
            },
            onLoadCharDataError: () => {
              document.body.removeChild(tempContainer);
              resolve(false);
            }
          });
        } catch {
          document.body.removeChild(tempContainer);
          resolve(false);
        }
      });
    } catch {
      return false;
    }
  }

  /**
   * Writer 準備就緒回調
   * @param char 字符
   * @param container 容器
   */
  private onWriterReady(char: string, container: HTMLElement): void {
    container.classList.add('writer-ready');
    console.log(`Writer ready for character: ${char}`);
  }

  /**
   * Writer 錯誤回調
   * @param char 字符
   * @param container 容器
   */
  private onWriterError(char: string, container: HTMLElement): void {
    console.warn(`No stroke data available for character: ${char}`);
    this.showErrorMessage(container, char);
  }

  /**
   * 顯示錯誤訊息
   * @param container 容器
   * @param char 字符
   */
  private showErrorMessage(container: HTMLElement, char: string): void {
    container.innerHTML = '';
    container.className = 'stroke-order-error';

    const errorMsg = document.createElement('div');
    errorMsg.className = 'error-message';
    errorMsg.textContent = `「${char}」暫無筆順資料`;

    container.appendChild(errorMsg);
  }

  /**
   * 更新配置
   * @param newConfig 新配置
   */
  updateConfig(newConfig: Partial<WriterConfig>): void {
    this.config = { ...this.config, ...newConfig };
  }

  /**
   * 銷毀指定字符的 writer
   * @param char 字符
   */
  destroyWriter(char: string): void {
    const writer = this.writers.get(char);
    if (writer && writer.destroy) {
      try {
        writer.destroy();
      } catch (error) {
        console.warn(`Failed to destroy writer for ${char}:`, error);
      }
    }
    this.writers.delete(char);
  }

  /**
   * 銷毀所有 writers
   */
  destroyAll(): void {
    for (const char of this.writers.keys()) {
      this.destroyWriter(char);
    }
    this.writers.clear();
  }

  /**
   * 取得指定字符的 writer
   * @param char 字符
   * @returns HanziWriter 實例或 undefined
   */
  getWriter(char: string): any {
    return this.writers.get(char);
  }

  /**
   * 顯示筆順顏色說明
   */
  private showStrokeInfo(): void {
    const message = `
筆順顏色說明：

🖤 黑色筆畫：字符的一般筆畫
🔵 藍色筆畫：字符的部首筆畫

部首是中文字的重要組成部分，通常與字的意思相關。
例如：
• 「河」字中的三點水部首（氵）表示與水有關
• 「樹」字中的木部首（木）表示與植物有關
• 「心」字中的心部首（心）表示與情感有關

了解部首有助於：
✓ 理解字的意思和結構
✓ 記憶字的寫法
✓ 查字典時分類查找
    `;

    alert(message.trim());
  }

  /**
   * 檢查 HanziWriter 是否已載入
   * @returns 是否已載入
   */
  isHanziWriterLoaded(): boolean {
    return this.isLoaded && !!window.HanziWriter;
  }
}
