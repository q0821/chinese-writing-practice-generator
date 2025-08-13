import { Character, PracticeConfig } from '@/types';

/**
 * 傳統台灣習字本列印佈局（垂直格式）
 */
export class PrintLayout {
  /**
   * 生成傳統習字本格式的 HTML（垂直排列）
   * @param characters 字符列表
   * @param config 配置
   * @returns HTML 字符串
   */
  static generateTraditionalLayout(characters: Character[], config: PracticeConfig): string {
    const pages = this.splitIntoPages(characters, 30); // A4能容納更多字符：每行6個字，約5行，共30個字一頁

    return pages
      .map((pageChars, pageIndex) => this.createPageHTML(pageChars, config, pageIndex + 1))
      .join('');
  }

  /**
   * 將字符分頁
   */
  private static splitIntoPages(characters: Character[], charsPerPage: number): Character[][] {
    const pages: Character[][] = [];
    for (let i = 0; i < characters.length; i += charsPerPage) {
      pages.push(characters.slice(i, i + charsPerPage));
    }
    return pages;
  }

  /**
   * 創建單頁 HTML（垂直格式）
   */
  private static createPageHTML(
    characters: Character[],
    config: PracticeConfig,
    pageNum: number
  ): string {
    // 每行6個字，充分利用A4寬度
    const rows = this.splitIntoRows(characters, 6);

    return `
      <div class="traditional-page" data-page="${pageNum}">
        <div class="page-title">${config.title}</div>
        ${rows.map(rowChars => this.createCharacterRow(rowChars, config)).join('')}
      </div>
    `;
  }

  /**
   * 將字符分行
   */
  private static splitIntoRows(characters: Character[], charsPerRow: number): Character[][] {
    const rows: Character[][] = [];
    for (let i = 0; i < characters.length; i += charsPerRow) {
      rows.push(characters.slice(i, i + charsPerRow));
    }
    return rows;
  }

  /**
   * 創建字符行（每行3個字，每個字下面有4行練習格）
   */
  private static createCharacterRow(characters: Character[], config: PracticeConfig): string {
    return `
      <div class="character-row">
        ${characters.map(char => this.createCharacterColumn(char, config)).join('')}
        ${this.fillEmptyColumns(characters.length, 6)}
      </div>
    `;
  }

  /**
   * 創建單個字符列（垂直排列：字符 + 4行練習格）
   */
  private static createCharacterColumn(character: Character, config: PracticeConfig): string {
    return `
      <div class="character-column">
        <!-- 標題字 -->
        <div class="header-char">
          <div class="char-cell">
            <div class="cell-grid">${this.createGridDots()}</div>
            <div class="example-character">${character.char}</div>
          </div>
          <div class="pinyin-label">${character.pinyin || ''}</div>
          ${
            character.hasStrokeOrder
              ? `<div class="stroke-demo hanzi-stroke-demo" data-char="${character.char}">筆順</div>`
              : '<div class="stroke-demo stroke-unavailable">筆順(暫無)</div>'
          }
        </div>
        
        <!-- 練習格（增加到8行以充分利用A4高度） -->
        <div class="practice-grids">
          ${Array.from(
            { length: 8 },
            (_, index) => `
            <div class="practice-cell">
              <div class="cell-grid">${this.createGridDots()}</div>
              ${index === 0 ? `<div class="trace-character">${character.char}</div>` : ''}
            </div>
          `
          ).join('')}
        </div>
      </div>
    `;
  }

  /**
   * 填充空白列
   */
  private static fillEmptyColumns(usedCount: number, totalCount: number): string {
    const emptyCount = Math.max(0, totalCount - usedCount);
    return Array.from(
      { length: emptyCount },
      () => `
      <div class="character-column empty-column">
        <div class="header-char">
          <div class="char-cell">
            <div class="cell-grid">${this.createGridDots()}</div>
          </div>
          <div class="pinyin-label"></div>
        </div>
        <div class="practice-grids">
          ${Array.from(
            { length: 8 },
            () => `
            <div class="practice-cell">
              <div class="cell-grid">${this.createGridDots()}</div>
            </div>
          `
          ).join('')}
        </div>
      </div>
    `
    ).join('');
  }

  /**
   * 創建九宮格點線
   */
  private static createGridDots(): string {
    return Array.from({ length: 9 }, () => '<div class="grid-dot"></div>').join('');
  }
}
