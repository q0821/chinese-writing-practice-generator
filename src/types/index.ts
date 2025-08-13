/**
 * 字符相關類型定義
 */
export interface Character {
  /** 中文字符 */
  char: string;
  /** 注音符號 */
  pinyin: string;
  /** 是否有筆順資料 */
  hasStrokeOrder: boolean;
}

/**
 * 練習配置
 */
export interface PracticeConfig {
  /** 練習表標題 */
  title: string;
  /** 是否顯示注音 */
  showPinyin: boolean;
  /** 是否顯示筆順 */
  showStrokeOrder: boolean;
  /** 描寫模式 */
  traceMode: TraceMode;
  /** 描寫字符透明度 */
  opacity: number;
  /** 每頁練習格數量 */
  gridCount: number;
}

/**
 * 描寫模式
 */
export type TraceMode = 'blank' | 'semi' | 'full';

/**
 * 列印設定
 */
export interface PrintSettings {
  /** 列印時是否包含筆順 */
  includeStrokeOrder: boolean;
  /** 列印時是否包含注音 */
  includePinyin: boolean;
  /** 每頁字符數量 */
  charactersPerPage: number;
}

/**
 * 字符驗證結果
 */
export interface ValidationResult {
  /** 驗證是否成功 */
  isValid: boolean;
  /** 過濾後的字符列表 */
  validChars: string[];
  /** 錯誤訊息（如果有的話） */
  errorMessage?: string;
}

/**
 * HanziWriter 配置
 */
export interface WriterConfig {
  /** 畫布寬度 */
  width: number;
  /** 畫布高度 */
  height: number;
  /** 筆畫動畫速度 */
  strokeAnimationSpeed: number;
  /** 筆畫間延遲 */
  delayBetweenStrokes: number;
  /** 筆畫顏色 */
  strokeColor: string;
  /** 部首顏色 */
  radicalColor?: string;
  /** 是否顯示輪廓 */
  showOutline: boolean;
}

/**
 * 注音字典條目
 */
export interface PinyinEntry {
  /** 字符 */
  char: string;
  /** 注音符號 */
  pinyin: string;
  /** 是否為破音字 */
  isPolyphone?: boolean;
  /** 破音字的所有讀音 */
  alternativePinyin?: string[];
}

/**
 * 練習格樣式配置
 */
export interface GridStyle {
  /** 格子大小 */
  size: number;
  /** 邊框寬度 */
  borderWidth: number;
  /** 邊框顏色 */
  borderColor: string;
  /** 網格線顏色 */
  gridColor: string;
  /** 範例格背景色 */
  exampleBgColor: string;
}

/**
 * 事件處理器類型
 */
export type EventHandler<T = Event> = (event: T) => void;

/**
 * 儲存鍵名常數
 */
export const STORAGE_KEYS = {
  PRACTICE_CONFIG: 'practice-config',
  CUSTOM_PINYIN: 'custom-pinyin',
  USER_PREFERENCES: 'user-preferences'
} as const;

/**
 * 預設配置值
 */
export const DEFAULT_CONFIG: PracticeConfig = {
  title: '中文寫字練習',
  showPinyin: true,
  showStrokeOrder: true,
  traceMode: 'semi',
  opacity: 0.3,
  gridCount: 12
};

export const DEFAULT_GRID_STYLE: GridStyle = {
  size: 60,
  borderWidth: 2,
  borderColor: '#000000',
  gridColor: '#cccccc',
  exampleBgColor: '#f0f8ff'
};

export const DEFAULT_WRITER_CONFIG: WriterConfig = {
  width: 160,
  height: 160,
  strokeAnimationSpeed: 0.8,
  delayBetweenStrokes: 200,
  strokeColor: '#333333',
  radicalColor: '#2196F3', // 藍色表示部首，更清晰易懂
  showOutline: true
};
