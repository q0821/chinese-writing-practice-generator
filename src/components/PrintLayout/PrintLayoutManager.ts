import { Character, PracticeConfig } from '@/types';
import { PrintLayout } from './PrintLayout';
import { StrokeAnimation } from '@/components/StrokeAnimation/StrokeAnimation';

/**
 * 傳統習字本佈局管理器
 */
export class PrintLayoutManager {
  private strokeAnimation: StrokeAnimation;
  private container: HTMLElement | null = null;

  constructor() {
    this.strokeAnimation = new StrokeAnimation();
  }

  /**
   * 初始化傳統格式
   * @param container 容器元素
   * @param characters 字符列表
   * @param config 配置
   */
  async init(
    container: HTMLElement,
    characters: Character[],
    config: PracticeConfig
  ): Promise<void> {
    this.container = container;

    // 生成傳統習字本 HTML
    const traditionalHTML = PrintLayout.generateTraditionalLayout(characters, config);

    // 確保容器可見並直接設置內容
    container.style.display = 'block';
    container.style.visibility = 'visible';
    container.innerHTML = traditionalHTML;

    // 在列印時不初始化筆順動畫以避免延遲
    if (!window.matchMedia('print').matches) {
      await this.initStrokeAnimations(container);
    }
  }

  /**
   * 初始化筆順動畫
   * @param container 容器
   */
  private async initStrokeAnimations(container: HTMLElement): Promise<void> {
    // 查找所有需要筆順的元素
    const strokeDemos = container.querySelectorAll('.hanzi-stroke-demo');

    for (const demo of strokeDemos) {
      const char = demo.getAttribute('data-char');
      if (!char) continue;

      // 檢查是否有筆順資料
      const hasStrokeData = await this.strokeAnimation.hasStrokeOrderData(char);

      if (hasStrokeData) {
        // 添加點擊事件來顯示筆順
        demo.addEventListener('click', async e => {
          e.preventDefault();
          e.stopPropagation();
          await this.showStrokeOrderPopup(char, demo as HTMLElement);
        });

        // 更新樣式表示可點擊
        demo.classList.add('stroke-available');
      } else {
        // 無筆順資料時的樣式
        demo.classList.add('stroke-unavailable');
        (demo as HTMLElement).textContent = '筆順(暫無)';
      }
    }
  }

  /**
   * 顯示筆順動畫彈窗
   * @param char 字符
   * @param trigger 觸發元素
   */
  private async showStrokeOrderPopup(char: string, trigger: HTMLElement): Promise<void> {
    // 創建彈窗容器
    const popup = document.createElement('div');
    popup.className = 'stroke-popup';
    popup.innerHTML = `
      <div class="stroke-popup-content">
        <div class="stroke-popup-header">
          <h3>「${char}」筆順動畫</h3>
          <button class="close-popup">×</button>
        </div>
        <div class="stroke-animation-container" id="stroke-container-${char}"></div>
      </div>
      <div class="stroke-popup-overlay"></div>
    `;

    // 添加到 body
    document.body.appendChild(popup);

    // 獲取動畫容器
    const animationContainer = popup.querySelector('.stroke-animation-container') as HTMLElement;

    // 創建筆順動畫
    await this.strokeAnimation.createWriter(char, animationContainer);

    // 添加關閉事件
    const closeBtn = popup.querySelector('.close-popup') as HTMLElement;
    const overlay = popup.querySelector('.stroke-popup-overlay') as HTMLElement;

    const closePopup = () => {
      document.body.removeChild(popup);
      this.strokeAnimation.destroyWriter(char);
    };

    closeBtn.addEventListener('click', closePopup);
    overlay.addEventListener('click', closePopup);

    // ESC 鍵關閉
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closePopup();
        document.removeEventListener('keydown', handleKeyPress);
      }
    };
    document.addEventListener('keydown', handleKeyPress);
  }

  /**
   * 切換到傳統格式
   * @param characters 字符列表
   * @param config 配置
   */
  async switchToTraditionalLayout(characters: Character[], config: PracticeConfig): Promise<void> {
    if (!this.container) return;

    // 添加切換動畫
    this.container.style.opacity = '0.5';

    try {
      await this.init(this.container, characters, config);
    } finally {
      this.container.style.opacity = '1';
    }
  }

  /**
   * 銷毀管理器
   */
  destroy(): void {
    this.strokeAnimation.destroyAll();

    // 移除所有彈窗
    const popups = document.querySelectorAll('.stroke-popup');
    popups.forEach(popup => {
      if (popup.parentNode) {
        popup.parentNode.removeChild(popup);
      }
    });
  }
}
