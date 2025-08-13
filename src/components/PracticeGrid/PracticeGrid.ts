import { Character, TraceMode, GridStyle, DEFAULT_GRID_STYLE } from '@/types';

/**
 * 練習格系統類
 * 負責產生真正的九宮格練習格子
 */
export class PracticeGrid {
  private gridStyle: GridStyle;
  private container: HTMLElement | null = null;

  constructor(gridStyle: GridStyle = DEFAULT_GRID_STYLE) {
    this.gridStyle = { ...DEFAULT_GRID_STYLE, ...gridStyle };
  }

  /**
   * 初始化練習格系統
   * @param container 容器元素
   */
  init(container: HTMLElement): void {
    this.container = container;
    this.container.className = 'practice-grid-container';
  }

  /**
   * 產生練習格
   * @param characters 字符列表
   * @param traceMode 描寫模式
   * @param opacity 透明度
   * @param gridCount 每個字符的格子數量
   * @returns 生成的練習格元素
   */
  generateGrid(
    characters: Character[],
    traceMode: TraceMode = 'semi',
    opacity: number = 0.3,
    gridCount: number = 12
  ): HTMLElement {
    const gridContainer = document.createElement('div');
    gridContainer.className = 'character-grid-container';

    characters.forEach((character, charIndex) => {
      const characterSection = this.createCharacterSection(
        character,
        traceMode,
        opacity,
        gridCount,
        charIndex
      );
      gridContainer.appendChild(characterSection);
    });

    return gridContainer;
  }

  /**
   * 建立單個字符的練習區域
   * @param character 字符資訊
   * @param traceMode 描寫模式
   * @param opacity 透明度
   * @param gridCount 格子數量
   * @param charIndex 字符索引
   * @returns 字符練習區域元素
   */
  private createCharacterSection(
    character: Character,
    traceMode: TraceMode,
    opacity: number,
    gridCount: number,
    charIndex: number
  ): HTMLElement {
    const section = document.createElement('div');
    section.className = 'character-section';
    section.setAttribute('data-char', character.char);
    section.setAttribute('data-char-index', charIndex.toString());

    // 字符標題
    const title = document.createElement('div');
    title.className = 'character-title';
    title.textContent = character.char;
    section.appendChild(title);

    // 注音區域 - 創建可編輯的注音元素
    const pinyinContainer = document.createElement('div');
    pinyinContainer.className = 'pinyin-container';

    // 如果有注音，顯示注音；如果沒有，顯示占位符
    if (character.pinyin) {
      pinyinContainer.textContent = character.pinyin;
    } else {
      pinyinContainer.textContent = '點擊添加注音';
      pinyinContainer.classList.add('no-pinyin');
    }

    section.appendChild(pinyinContainer);

    // 筆順區域
    const strokeOrderContainer = document.createElement('div');
    strokeOrderContainer.className = 'stroke-order-container';
    strokeOrderContainer.setAttribute('data-char', character.char);

    // 不在這裡處理筆順內容，留給主應用程序處理

    section.appendChild(strokeOrderContainer);

    // 練習格子區域
    const gridsContainer = document.createElement('div');
    gridsContainer.className = 'grids-container';

    for (let i = 0; i < gridCount; i++) {
      const grid = this.createSingleGrid(character.char, i, traceMode, opacity);
      gridsContainer.appendChild(grid);
    }

    section.appendChild(gridsContainer);

    return section;
  }

  /**
   * 建立單個九宮格
   * @param char 字符
   * @param gridIndex 格子索引
   * @param traceMode 描寫模式
   * @param opacity 透明度
   * @returns 九宮格元素
   */
  private createSingleGrid(
    char: string,
    gridIndex: number,
    traceMode: TraceMode,
    opacity: number
  ): HTMLElement {
    const gridContainer = document.createElement('div');
    gridContainer.className = `practice-grid ${gridIndex === 0 ? 'example-grid' : ''}`;
    gridContainer.style.width = `${this.gridStyle.size}px`;
    gridContainer.style.height = `${this.gridStyle.size}px`;
    gridContainer.style.border = `${this.gridStyle.borderWidth}px solid ${this.gridStyle.borderColor}`;

    // 建立真正的九宮格（3x3網格）
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        const cell = document.createElement('div');
        cell.className = 'grid-cell';
        cell.style.borderRight = col < 2 ? `1px solid ${this.gridStyle.gridColor}` : 'none';
        cell.style.borderBottom = row < 2 ? `1px solid ${this.gridStyle.gridColor}` : 'none';
        gridContainer.appendChild(cell);
      }
    }

    // 範例格背景
    if (gridIndex === 0) {
      gridContainer.style.backgroundColor = this.gridStyle.exampleBgColor;
    }

    // 添加字符（根據描寫模式）
    const shouldShowChar = this.shouldShowCharacterInGrid(gridIndex, traceMode);
    if (shouldShowChar) {
      const charElement = this.createCharacterElement(char, gridIndex === 0, opacity);
      gridContainer.appendChild(charElement);
    }

    return gridContainer;
  }

  /**
   * 建立字符元素
   * @param char 字符
   * @param isExample 是否為範例格
   * @param opacity 透明度
   * @returns 字符元素
   */
  private createCharacterElement(
    char: string,
    isExample: boolean = false,
    opacity: number = 0.3
  ): HTMLElement {
    const charElement = document.createElement('div');
    charElement.className = `grid-character ${isExample ? 'example-char' : 'trace-char'}`;
    charElement.textContent = char;

    // 設定樣式
    charElement.style.position = 'absolute';
    charElement.style.top = '50%';
    charElement.style.left = '50%';
    charElement.style.transform = 'translate(-50%, -50%)';
    charElement.style.fontSize = `${Math.floor(this.gridStyle.size * 0.6)}px`;
    charElement.style.fontWeight = '400';
    charElement.style.pointerEvents = 'none';
    charElement.style.userSelect = 'none';

    if (isExample) {
      charElement.style.color = '#000000';
      charElement.style.fontWeight = '500';
    } else {
      charElement.style.color = '#999999';
      charElement.style.opacity = opacity.toString();
    }

    return charElement;
  }

  /**
   * 判斷格子是否應該顯示字符
   * @param gridIndex 格子索引
   * @param traceMode 描寫模式
   * @returns 是否顯示字符
   */
  private shouldShowCharacterInGrid(gridIndex: number, traceMode: TraceMode): boolean {
    switch (traceMode) {
      case 'blank':
        return gridIndex === 0; // 只有範例格顯示
      case 'semi':
        return gridIndex === 0 || gridIndex % 2 === 1; // 範例格 + 奇數格
      case 'full':
        return true; // 所有格子都顯示
      default:
        return gridIndex === 0;
    }
  }

  /**
   * 更新描寫模式
   * @param traceMode 新的描寫模式
   * @param opacity 透明度
   */
  updateTraceMode(traceMode: TraceMode, opacity: number = 0.3): void {
    if (!this.container) return;

    const grids = this.container.querySelectorAll('.practice-grid');
    grids.forEach((grid, index) => {
      const gridIndex = index % 12; // 假設每個字符有12個格子
      const existingChar = grid.querySelector('.grid-character');

      if (existingChar) {
        existingChar.remove();
      }

      const char = grid.closest('.character-section')?.getAttribute('data-char');
      if (char && this.shouldShowCharacterInGrid(gridIndex, traceMode)) {
        const charElement = this.createCharacterElement(char, gridIndex === 0, opacity);
        grid.appendChild(charElement);
      }
    });
  }

  /**
   * 更新透明度
   * @param opacity 新的透明度值
   */
  updateOpacity(opacity: number): void {
    if (!this.container) return;

    const traceChars = this.container.querySelectorAll('.trace-char');
    traceChars.forEach(char => {
      (char as HTMLElement).style.opacity = opacity.toString();
    });
  }

  /**
   * 更新格子樣式
   * @param newStyle 新的樣式配置
   */
  updateGridStyle(newStyle: Partial<GridStyle>): void {
    this.gridStyle = { ...this.gridStyle, ...newStyle };

    if (!this.container) return;

    // 重新應用樣式到現有的格子
    const grids = this.container.querySelectorAll('.practice-grid');
    grids.forEach(grid => {
      const gridElement = grid as HTMLElement;
      gridElement.style.width = `${this.gridStyle.size}px`;
      gridElement.style.height = `${this.gridStyle.size}px`;
      gridElement.style.border = `${this.gridStyle.borderWidth}px solid ${this.gridStyle.borderColor}`;

      // 更新格線顏色
      const cells = grid.querySelectorAll('.grid-cell');
      cells.forEach((cell, index) => {
        const cellElement = cell as HTMLElement;
        const row = Math.floor(index / 3);
        const col = index % 3;

        cellElement.style.borderRight = col < 2 ? `1px solid ${this.gridStyle.gridColor}` : 'none';
        cellElement.style.borderBottom = row < 2 ? `1px solid ${this.gridStyle.gridColor}` : 'none';
      });

      // 更新字符大小
      const charElement = grid.querySelector('.grid-character') as HTMLElement;
      if (charElement) {
        charElement.style.fontSize = `${Math.floor(this.gridStyle.size * 0.6)}px`;
      }
    });
  }

  /**
   * 清除所有練習格
   */
  clear(): void {
    if (this.container) {
      this.container.innerHTML = '';
    }
  }

  /**
   * 取得當前格子樣式
   * @returns 當前的格子樣式
   */
  getGridStyle(): GridStyle {
    return { ...this.gridStyle };
  }
}
