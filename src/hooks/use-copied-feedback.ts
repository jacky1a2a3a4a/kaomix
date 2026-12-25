"use client";

// React
import { useEffect, useRef, useState } from "react";

// Utils & Configs
import { COPIED_MS } from "@/lib/motion";

// 複製成功後短暫標示該筆，時間到就還原
export const useCopiedFeedback = <T,>() => {
  const [value, setValue] = useState<T | null>(null);
  const timerRef = useRef<number | null>(null);

  // 清掉尚未觸發的提示計時器
  const clearTimer = () => {
    if (timerRef.current === null) {
      return;
    }

    window.clearTimeout(timerRef.current);
    timerRef.current = null;
  };

  // 開始顯示複製成功
  const flash = (next: T) => {
    clearTimer();
    setValue(next);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setValue((current) => (current === next ? null : current));
    }, COPIED_MS);
  };

  // 這筆是否正在顯示複製成功
  const isActive = (token: T) => value === token;

  // 卸載時清掉提示計時器
  useEffect(
    () => () => {
      clearTimer();
    },
    [],
  );

  return {
    flash,
    isActive,
  };
};
