"use client";

// React
import { useSyncExternalStore } from "react";

// Utils & Configs
import {
  getServerStoredList,
  getStoredList,
  setStoredList,
  subscribeToStorage,
} from "@/lib/storage";

// 訂閱 localStorage 字串清單
export const useStoredList = (key: string) => {
  const items = useSyncExternalStore(
    subscribeToStorage,
    () => getStoredList(key),
    getServerStoredList,
  );

  // 覆寫目前清單
  const setItems = (next: string[]) => {
    setStoredList(key, next);
  };

  return [items, setItems] as const;
};
