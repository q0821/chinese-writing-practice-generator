import { Character, PracticeConfig } from '@/types';
import { PrintLayoutManager } from '@/components/PrintLayout/PrintLayoutManager';
import { PracticeGrid } from '@/components/PracticeGrid/PracticeGrid';
import { StrokeAnimation } from '@/components/StrokeAnimation/StrokeAnimation';

/**
 * 佈局管理器 - 處理格式切換
 */
export class LayoutManager {
  private printLayoutManager: PrintLayoutManager;
  private practiceGrid: PracticeGrid;
  private strokeAnimation: StrokeAnimation;

  constructor(
    practiceGrid: PracticeGrid,
    strokeAnimation: StrokeAnimation,
    printLayoutManager: PrintLayoutManager
  ) {
    this.practiceGrid = practiceGrid;
    this.strokeAnimation = strokeAnimation;
    this.printLayoutManager = printLayoutManager;
  }

  /**
   * 切換到傳統格式
   */
  async switchToTraditionalLayout(
    container: HTMLElement,
    characters: Character[],
    config: PracticeConfig
  ): Promise<void> {
    await this.printLayoutManager.init(container, characters, config);
  }

  /**
   * 切換到現代格式
   */
  async switchToModernLayout(
    container: HTMLElement,
    characters: Character[],
    config: PracticeConfig,
    onStrokeAnimationsInit?: (characters: Character[]) => Promise<void>,
    onPinyinEditingInit?: (characters: Character[]) => void
  ): Promise<void> {
    // 生成現代格式的練習格
    const gridContainer = this.practiceGrid.generateGrid(
      characters,
      config.traceMode,
      config.opacity,
      config.gridCount
    );
    container.appendChild(gridContainer);

    // 處理筆順動畫和注音編輯
    if (config.showStrokeOrder && onStrokeAnimationsInit) {
      await onStrokeAnimationsInit(characters);
    }

    if (onPinyinEditingInit) {
      onPinyinEditingInit(characters);
    }
  }

  /**
   * 銷毀資源
   */
  destroy(): void {
    this.printLayoutManager.destroy();
  }
}
