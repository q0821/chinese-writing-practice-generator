/**
 * Vitest 測試設定檔案
 */

// 設定 jsdom 環境
import { beforeAll, afterAll, afterEach } from 'vitest';

// Mock window.HanziWriter 為測試環境
beforeAll(() => {
  // 模擬 HanziWriter
  Object.defineProperty(window, 'HanziWriter', {
    value: {
      create: () => ({
        animateCharacter: () => Promise.resolve(),
        showCharacter: () => {},
        hideCharacter: () => {},
        destroy: () => {}
      })
    },
    writable: true
  });

  // 模擬 localStorage
  Object.defineProperty(window, 'localStorage', {
    value: {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {},
      clear: () => {}
    },
    writable: true
  });
});

// 清理每個測試後的 DOM
afterEach(() => {
  document.body.innerHTML = '';
});
