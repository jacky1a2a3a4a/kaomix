"use client";

// React
import { useCallback, useRef, useState, type PointerEvent } from "react";

// Components
import CanvasDropLayer from "@/components/CanvasDropLayer";
import DiscoveryWall from "@/components/DiscoveryWall";
import HomeDirectory from "@/components/HomeDirectory";
import RemixCanvas, { type RemixCanvasApi } from "@/components/RemixCanvas";
import SaveLimitModal from "@/components/SaveLimitModal";
import StagingTray from "@/components/StagingTray";

// Hooks
import { useCanvasDrag } from "@/hooks/use-canvas-drag";
import { useStoredList } from "@/hooks/use-stored-list";

// Utils & Configs
import { getExplorePresets, getLatestPresets } from "@/data";
import { trackEvent, type DiscoveryOrigin } from "@/lib/analytics";
import type { CanvasDragPayload, CanvasDropPreview } from "@/lib/canvas-drag";
import {
  addSavedValue,
  FAVORITES_LIMIT,
  prependUnique,
  STORAGE_KEYS,
  TRAY_LIMIT,
} from "@/lib/storage";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { KaomojiPart, Locale, PresetKaomoji } from "@/types/kaomoji";

type HomeStudioProps = {
  locale: Locale;
  dictionary: Dictionary;
  templates: PresetKaomoji[];
  parts: KaomojiPart[];
  presets: PresetKaomoji[];
};

// 首頁工作室：串起工作台、托盤、主牆與 localStorage
const HomeStudio = (props: HomeStudioProps) => {
  const [tray, setTray] = useStoredList(STORAGE_KEYS.tray);
  const [favorites, setFavorites] = useStoredList(STORAGE_KEYS.favorites);
  const canvasApiRef = useRef<RemixCanvasApi | null>(null);
  const [canvasText, setCanvasText] = useState("");
  const [saveLimitOpen, setSaveLimitOpen] = useState(false);
  const [pendingSaveText, setPendingSaveText] = useState("");

  // 把顏文字加入托盤最前方
  const handleAddToTray = (text: string) => {
    setTray(prependUnique(tray, text, TRAY_LIMIT));
  };

  // 清空托盤
  const handleClearTray = () => {
    setTray([]);
  };

  // 把目前畫布加入實驗成果；已保存不取消，已滿則提醒
  const handleSave = (text: string) => {
    if (!text || favorites.includes(text)) {
      return;
    }

    if (favorites.length >= FAVORITES_LIMIT) {
      setPendingSaveText(text);
      setSaveLimitOpen(true);
      return;
    }

    setFavorites(addSavedValue(favorites, text, FAVORITES_LIMIT));
    trackEvent("save_kaomoji", { origin: "canvas" });
  };

  // 關閉實驗成果已滿提醒，畫布內容維持不變
  const handleCloseSaveLimit = useCallback(() => {
    setSaveLimitOpen(false);
    setPendingSaveText("");
  }, []);

  // 在已滿提醒中刪除一筆；空出位置後自動保存目前畫布
  const handleRemoveFavoriteFromLimit = (text: string) => {
    const next = favorites.filter((item) => item !== text);

    if (pendingSaveText && next.length < FAVORITES_LIMIT) {
      setFavorites(addSavedValue(next, pendingSaveText, FAVORITES_LIMIT));
      trackEvent("save_kaomoji", { origin: "canvas" });
      setPendingSaveText("");
      setSaveLimitOpen(false);
      return;
    }

    setFavorites(next);
  };

  // 記住畫布拖放 API
  const handleCanvasApiChange = useCallback((api: RemixCanvasApi | null) => {
    canvasApiRef.current = api;
  }, []);

  // 依座標判斷拖移落點
  const hitTestDrop = (
    clientX: number,
    clientY: number,
    _payload: CanvasDragPayload,
    pointerType: string,
  ): CanvasDropPreview | null => {
    const api = canvasApiRef.current;
    const cursorPos = api?.hitTest(clientX, clientY, pointerType);

    if (cursorPos === null || cursorPos === undefined) {
      return null;
    }

    return { cursorPos };
  };

  // 把拖移結果寫入畫布
  const handleCanvasDrop = (payload: CanvasDragPayload, preview: CanvasDropPreview) => {
    const api = canvasApiRef.current;

    if (!api) {
      return;
    }

    trackEvent("drop_to_canvas", {
      origin: payload.kind === "wall" ? payload.origin : payload.kind,
    });

    if (payload.kind === "part") {
      api.applyPartDrop(payload.part, preview.cursorPos);
      return;
    }

    api.applyTextDrop(payload.text, preview.cursorPos);
  };

  const drag = useCanvasDrag({
    hitTest: hitTestDrop,
    onDrop: handleCanvasDrop,
  });

  // 零件開始按下，準備短按或拖移
  const handlePartPointerDown = (
    part: KaomojiPart,
    label: string,
    event: PointerEvent<HTMLButtonElement>,
  ) => {
    drag.bindSource({ kind: "part", part, label }).onPointerDown(event);
  };

  // 托盤項目開始按下，準備短按或拖移
  const handleTrayPointerDown = (
    text: string,
    event: PointerEvent<HTMLButtonElement>,
  ) => {
    drag.bindSource({ kind: "tray", text, label: text }).onPointerDown(event);
  };

  // 探索牆卡片開始按下，準備短按或拖移
  const handleWallPointerDown =
    (origin: DiscoveryOrigin | "home_directory") =>
    (text: string, event: PointerEvent<HTMLButtonElement>) => {
      drag
        .bindSource(
          { kind: "wall", text, label: text, origin },
          { holdOnTouch: true },
        )
        .onPointerDown(event);
    };

  return (
    <main className="flex flex-col gap-6">
      <RemixCanvas
        dictionary={props.dictionary}
        templates={props.templates}
        parts={props.parts}
        saved={favorites.includes(canvasText)}
        dragActive={drag.dragging}
        dropPreview={drag.session?.preview ?? null}
        dropInsertText={
          drag.session?.preview ? drag.session.payload.label : null
        }
        onCanvasTextChange={setCanvasText}
        onSave={handleSave}
        onCanvasApiChange={handleCanvasApiChange}
        onPartPointerDown={handlePartPointerDown}
        consumeDragClick={drag.consumeClickSuppression}
      />

      <StagingTray
        dictionary={props.dictionary}
        items={tray}
        onClear={handleClearTray}
        onItemPointerDown={handleTrayPointerDown}
        consumeDragClick={drag.consumeClickSuppression}
      />

      <DiscoveryWall
        dictionary={props.dictionary}
        origin="latest"
        title={props.dictionary.home.latestTitle}
        hint={props.dictionary.home.latestHint}
        presets={getLatestPresets()}
        allPresets={props.presets}
        onAddToTray={handleAddToTray}
        onItemPointerDown={handleWallPointerDown("latest")}
        consumeDragClick={drag.consumeClickSuppression}
      />

      <DiscoveryWall
        dictionary={props.dictionary}
        origin="explore"
        title={props.dictionary.home.wallTitle}
        hint={props.dictionary.home.wallHint}
        presets={getExplorePresets()}
        allPresets={props.presets}
        onAddToTray={handleAddToTray}
        onItemPointerDown={handleWallPointerDown("explore")}
        consumeDragClick={drag.consumeClickSuppression}
      />

      <HomeDirectory
        locale={props.locale}
        dictionary={props.dictionary}
        presets={props.presets}
        onAddToTray={handleAddToTray}
        onItemPointerDown={handleWallPointerDown("home_directory")}
        consumeDragClick={drag.consumeClickSuppression}
      />

      <CanvasDropLayer session={drag.session} />
      <SaveLimitModal
        dictionary={props.dictionary}
        open={saveLimitOpen}
        items={favorites}
        pendingText={pendingSaveText}
        onRemove={handleRemoveFavoriteFromLimit}
        onClose={handleCloseSaveLimit}
      />
    </main>
  );
};

export default HomeStudio;
