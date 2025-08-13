/**
 * 筆順動畫說明工具
 */
export class StrokeInfo {
  /**
   * 創建筆順說明元素
   * @returns 包含筆順顏色說明的 HTML 元素
   */
  static createInfoElement(): HTMLElement {
    const infoContainer = document.createElement('div');
    infoContainer.className = 'stroke-info';

    infoContainer.innerHTML = `
      <div class="stroke-legend">
        <h4>筆順顏色說明：</h4>
        <div class="legend-item">
          <span class="color-dot stroke-color"></span>
          <span>黑色：一般筆畫</span>
        </div>
        <div class="legend-item">
          <span class="color-dot radical-color"></span>
          <span>藍色：部首筆畫</span>
        </div>
      </div>
    `;

    return infoContainer;
  }

  /**
   * 取得筆順顏色說明文字
   * @returns 說明文字
   */
  static getColorExplanation(): string {
    return `
筆順顏色說明：
• 黑色筆畫：字符的一般筆畫
• 藍色筆畫：字符的部首部分，幫助理解字的結構和意義

部首是中文字的重要組成部分，通常與字的意思相關。
例如：「河」字中的三點水部首（氵）表示與水有關。
    `.trim();
  }
}
