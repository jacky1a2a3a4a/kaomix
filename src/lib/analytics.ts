// Third-party
import { sendGAEvent } from "@next/third-parties/google";

// Types
import type { PresetCategory } from "@/types/kaomoji";

export type DiscoveryOrigin = "latest" | "explore";
export type DirectoryOrigin = "home_directory" | "directory";
export type PresetListOrigin = DiscoveryOrigin | DirectoryOrigin;
export type CopyOrigin = PresetListOrigin | "canvas" | "tray" | "saved";
export type CanvasDropOrigin =
  | DiscoveryOrigin
  | "home_directory"
  | "part"
  | "tray";
export type CopyViewMode = "default" | "search" | "similar";

type AnalyticsEvents = {
  copy_kaomoji: { origin: CopyOrigin; view_mode: CopyViewMode };
  drop_to_canvas: { origin: CanvasDropOrigin };
  save_kaomoji: { origin: "canvas" };
  search_kaomoji: { origin: DirectoryOrigin; has_results: "yes" | "no" };
  select_category: { origin: DirectoryOrigin; category: PresetCategory | "all" };
  view_similar: { origin: PresetListOrigin };
};

// 送出 GA 事件；未啟用 GA 時略過，且不傳送使用者輸入的內容
export const trackEvent = <Name extends keyof AnalyticsEvents>(
  name: Name,
  params: AnalyticsEvents[Name],
) => {
  if (!process.env.NEXT_PUBLIC_GA_ID || typeof window === "undefined") {
    return;
  }

  if (!("dataLayer" in window) || !window.dataLayer) {
    return;
  }

  sendGAEvent("event", name, params);
};
