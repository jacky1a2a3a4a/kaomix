export const STORAGE_KEYS = {
  tray: "kaopop.tray",
  favorites: "kaopop.favorites",
  recent: "kaopop.recent",
  pinCanvas: "kaopop.pinCanvas",
} as const;

export const TRAY_LIMIT = 20;
export const FAVORITES_LIMIT = 12;

const STORAGE_EVENT = "kaopop-storage";
const EMPTY_LIST: string[] = [];
const snapshotCache = new Map<string, { raw: string | null; value: string[] }>();

// 解析 localStorage 內的字串陣列
const parseStringList = (raw: string | null) => {
  if (!raw) {
    return EMPTY_LIST;
  }

  try {
    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return EMPTY_LIST;
    }

    return parsed.filter((item): item is string => typeof item === "string" && item.length > 0);
  } catch {
    return EMPTY_LIST;
  }
};

// 訂閱同分頁與跨分頁的儲存變更
export const subscribeToStorage = (onStoreChange: () => void) => {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(STORAGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(STORAGE_EVENT, onStoreChange);
  };
};

// 讀取指定鍵的字串清單，並快取快照避免無限重繪
export const getStoredList = (key: string) => {
  const raw = window.localStorage.getItem(key);
  const cached = snapshotCache.get(key);

  if (cached && cached.raw === raw) {
    return cached.value;
  }

  const value = parseStringList(raw);
  snapshotCache.set(key, { raw, value });
  return value;
};

// 伺服器端沒有 localStorage
export const getServerStoredList = () => EMPTY_LIST;

// 讀取布林偏好，沒有存過時使用預設值
export const getStoredFlag = (key: string, fallback: boolean) => {
  const raw = window.localStorage.getItem(key);

  if (raw === null) {
    return fallback;
  }

  return raw === "1";
};

// 寫入布林偏好並通知同分頁訂閱者
export const setStoredFlag = (key: string, value: boolean) => {
  window.localStorage.setItem(key, value ? "1" : "0");
  window.dispatchEvent(new Event(STORAGE_EVENT));
};

// 寫入字串清單並通知同分頁訂閱者
export const setStoredList = (key: string, items: string[]) => {
  const raw = JSON.stringify(items);
  window.localStorage.setItem(key, raw);
  snapshotCache.set(key, { raw, value: items });
  window.dispatchEvent(new Event(STORAGE_EVENT));
};

// 把項目移到清單最前面，並限制最大筆數
export const prependUnique = (items: string[], value: string, limit: number) => {
  const next = [value, ...items.filter((item) => item !== value)];
  return next.slice(0, limit);
};

// 把實驗成果加到最前面；已存在或已滿則維持原清單
export const addSavedValue = (items: string[], value: string, limit: number) => {
  if (!value || items.includes(value) || items.length >= limit) {
    return items;
  }

  return [value, ...items];
};
