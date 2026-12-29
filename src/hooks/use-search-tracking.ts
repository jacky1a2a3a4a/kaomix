"use client";

// React
import { useCallback, useEffect, useRef } from "react";

// Utils & Configs
import { trackEvent, type DirectoryOrigin } from "@/lib/analytics";

const SEARCH_TRACK_DELAY_MS = 1500;

type PendingSearch = {
  keyword: string;
  hasResults: boolean;
  origin: DirectoryOrigin;
};

// 停止輸入後記錄一次搜尋，只送出是否有結果
export const useSearchTracking = (
  query: string,
  resultCount: number,
  origin: DirectoryOrigin,
) => {
  const keyword = query.trim().toLowerCase();
  const hasResults = resultCount > 0;
  const pendingRef = useRef<PendingSearch | null>(null);
  const trackedRef = useRef("");

  // 送出尚未記錄的搜尋
  const flushSearch = useCallback(() => {
    const pending = pendingRef.current;

    if (!pending) {
      return;
    }

    pendingRef.current = null;
    trackedRef.current = pending.keyword;
    trackEvent("search_kaomoji", {
      origin: pending.origin,
      has_results: pending.hasResults ? "yes" : "no",
    });
  }, []);

  // 關鍵字變動時重新計時；清空搜尋時先補記上一筆
  useEffect(() => {
    if (!keyword) {
      flushSearch();
      trackedRef.current = "";
      return;
    }

    if (trackedRef.current === keyword) {
      pendingRef.current = null;
      return;
    }

    pendingRef.current = { keyword, hasResults, origin };
    const timer = window.setTimeout(flushSearch, SEARCH_TRACK_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [flushSearch, hasResults, keyword, origin]);

  // 離開頁面前補記尚未送出的搜尋
  useEffect(() => flushSearch, [flushSearch]);
};
