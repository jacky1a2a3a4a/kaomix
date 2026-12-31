// Remotion
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Components
import FingerDot from "../components/FingerDot";
import MobileHome from "../components/MobileHome";
import PhoneFrame from "../components/PhoneFrame";

// Utils & Configs
import {
  CANVAS_PAGE,
  CARD_A_PAGE,
  CARD_A_TEXT_PAGE,
  OVERLAY_CENTER,
  CARD_B_PAGE,
  COUPLE_HEART_INDEX,
  FINAL_KAOMOJI,
  HELPER_DROP,
  INTRO_FONT,
  KAOMOJI_A,
  KAOMOJI_B,
  MATCH_SCALE,
  PART_ARM,
  PART_ARM_INSERT,
  PART_CHEEK,
  PART_CHEEK_INSERT,
  PART_EQUALS,
  PART_FLOWER,
  PART_RING,
  PART_SPARK,
  PART_STAR,
  PART_STAR_INSERT,
  RING_INDEX,
  SCREEN,
  SCROLL_LATEST,
  SCROLL_UPPER,
  SPARK_INDEX,
  ARM_CURSOR,
  BLUSH_CURSOR_1,
  BLUSH_CURSOR_2,
  FLOWER_CURSOR,
  STAR_CURSOR_1,
  STAR_CURSOR_2,
  STEP_ARM,
  STEP_BLUSH_1,
  STEP_BLUSH_2,
  STEP_DELETED,
  STEP_EQUALS,
  STEP_FLOWER,
  STEP_MIX,
  STEP_SPARK,
  STEP_STAR_1,
  STEP_STAR_2,
  pagePoint,
  partIndex,
  partPoint,
  screenPoint,
  type LabTab,
} from "../mobile-layout";
import { PHONE, clamp01, quadraticPoint, type Point } from "../layout";
import { COLORS, FONT_KAOMOJI, snapSpring } from "../theme";

const T = {
  overlayHoldEnd: 4,
  phoneInEnd: 14,
  handoffEnd: 22,
  zoomHoldEnd: 42,
  zoomOutEnd: 54,
  settleEnd: 60,
  dragAStart: 66,
  dragAEnd: 122,
  dragBStart: 162,
  dragBEnd: 218,
  pauseEnd: 258,
  scrollUpEnd: 294,
  zoomUpperEnd: 306,
  helperCloseEnd: 318,
  symbolTab: 334,
  deleteHeart: 346,
  dragEqStart: 352,
  dragEqEnd: 392,
  cheekTab: 398,
  dragCheekStart: 402,
  dragCheekEnd: 442,
  dragCheek2Start: 448,
  dragCheek2End: 488,
  starTab: 494,
  dragStarStart: 500,
  dragStarEnd: 540,
  dragStar2Start: 546,
  dragStar2End: 586,
  armsTab: 592,
  dragArmStart: 598,
  dragArmEnd: 638,
  decorTab: 644,
  dragFlowerStart: 650,
  dragFlowerEnd: 690,
  dragSparkStart: 696,
  dragSparkEnd: 736,
  dragRingStart: 742,
  dragRingEnd: 782,
  copyPress: 806,
  copyDone: 818,
  fadeStart: 866,
  fadeEnd: 915,
} as const;

export const DEMO_T = T;

const UPPER_MARGIN = 48;
const UPPER_SCALE = (1080 - UPPER_MARGIN * 2) / PHONE.width;
const UPPER_TX = 540 - UPPER_SCALE * (PHONE.left + PHONE.width / 2);
const UPPER_TY = 24 - UPPER_SCALE * PHONE.top;

type DragKind =
  | "cardA"
  | "cardB"
  | "equals"
  | "cheek"
  | "star"
  | "arm"
  | "flower"
  | "spark"
  | "ring"
  | null;

// 依幀數判斷目前是否正在拖曳
const getDragKind = (frame: number): DragKind => {
  if (frame >= T.dragAStart && frame < T.dragAEnd) {
    return "cardA";
  }

  if (frame >= T.dragBStart && frame < T.dragBEnd) {
    return "cardB";
  }

  if (frame >= T.dragEqStart && frame < T.dragEqEnd) {
    return "equals";
  }

  if (
    (frame >= T.dragCheekStart && frame < T.dragCheekEnd) ||
    (frame >= T.dragCheek2Start && frame < T.dragCheek2End)
  ) {
    return "cheek";
  }

  if (
    (frame >= T.dragStarStart && frame < T.dragStarEnd) ||
    (frame >= T.dragStar2Start && frame < T.dragStar2End)
  ) {
    return "star";
  }

  if (frame >= T.dragArmStart && frame < T.dragArmEnd) {
    return "arm";
  }

  if (frame >= T.dragFlowerStart && frame < T.dragFlowerEnd) {
    return "flower";
  }

  if (frame >= T.dragSparkStart && frame < T.dragSparkEnd) {
    return "spark";
  }

  if (frame >= T.dragRingStart && frame < T.dragRingEnd) {
    return "ring";
  }

  return null;
};

// 取得目前這次臉頰零件拖曳的起迄幀
const getCheekDragRange = (frame: number) => {
  if (frame >= T.dragCheek2Start) {
    return { start: T.dragCheek2Start, end: T.dragCheek2End };
  }

  return { start: T.dragCheekStart, end: T.dragCheekEnd };
};

// 取得目前這次米字零件拖曳的起迄幀
const getStarDragRange = (frame: number) => {
  if (frame >= T.dragStar2Start) {
    return { start: T.dragStar2Start, end: T.dragStar2End };
  }

  return { start: T.dragStarStart, end: T.dragStarEnd };
};

// 依拖曳種類取得手指開始移動的幀
const getDragStart = (frame: number, drag: DragKind) => {
  if (drag === "cardA") {
    return T.dragAStart;
  }

  if (drag === "cardB") {
    return T.dragBStart;
  }

  if (drag === "equals") {
    return T.dragEqStart;
  }

  if (drag === "cheek") {
    return getCheekDragRange(frame).start;
  }

  if (drag === "star") {
    return getStarDragRange(frame).start;
  }

  if (drag === "arm") {
    return T.dragArmStart;
  }

  if (drag === "flower") {
    return T.dragFlowerStart;
  }

  if (drag === "spark") {
    return T.dragSparkStart;
  }

  return T.dragRingStart;
};

// 把未縮放的畫面座標換到目前鏡頭
const mapCamera = (point: Point, camera: { scale: number; tx: number; ty: number }): Point => ({
  x: camera.tx + camera.scale * point.x,
  y: camera.ty + camera.scale * point.y,
});

// 進場時把卡片字對準 Scene 1 中央字，上滑時同步放大到手機上半部
const getCamera = (frame: number) => {
  const text = pagePoint(CARD_A_TEXT_PAGE.x, CARD_A_TEXT_PAGE.y, SCROLL_LATEST);
  const matchedX = OVERLAY_CENTER.x - text.x * MATCH_SCALE;
  const matchedY = OVERLAY_CENTER.y - text.y * MATCH_SCALE;
  // 縮放與位移共用同一條緩動，避免第一幀就把字往下帶
  const zoomEase = Easing.inOut(Easing.cubic);
  const enterScale = interpolate(frame, [T.zoomHoldEnd, T.zoomOutEnd], [MATCH_SCALE, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: zoomEase,
  });
  const enterX = interpolate(frame, [T.zoomHoldEnd, T.zoomOutEnd], [matchedX, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: zoomEase,
  });
  const enterY = interpolate(frame, [T.zoomHoldEnd, T.zoomOutEnd], [matchedY, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: zoomEase,
  });
  const upper = interpolate(frame, [T.pauseEnd, T.zoomUpperEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return {
    scale: enterScale + (UPPER_SCALE - 1) * upper,
    tx: enterX + UPPER_TX * upper,
    ty: enterY + UPPER_TY * upper,
  };
};

// 依幀數取得捲動、畫布、分頁與複製狀態
const getDemoState = (frame: number) => {
  const drag = getDragKind(frame);
  const dragging = drag !== null;
  const scrollY = interpolate(frame, [T.pauseEnd, T.scrollUpEnd], [SCROLL_LATEST, SCROLL_UPPER], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  let canvasText = "";
  let cursorPos = 0;
  let lastDrop = -999;
  let activeTab: LabTab = "frame";

  if (frame >= T.dragAEnd) {
    canvasText = KAOMOJI_A;
    cursorPos = KAOMOJI_A.length;
    lastDrop = T.dragAEnd;
  }

  if (frame >= T.dragBEnd) {
    canvasText = STEP_MIX;
    cursorPos = STEP_MIX.length;
    lastDrop = T.dragBEnd;
  }

  if (frame >= T.symbolTab) {
    activeTab = "symbol";
    cursorPos = COUPLE_HEART_INDEX + 1;
  }

  if (frame >= T.deleteHeart) {
    canvasText = STEP_DELETED;
    cursorPos = COUPLE_HEART_INDEX;
    lastDrop = T.deleteHeart;
  }

  if (frame >= T.dragEqEnd) {
    canvasText = STEP_EQUALS;
    cursorPos = COUPLE_HEART_INDEX + PART_EQUALS.length;
    lastDrop = T.dragEqEnd;
  }

  if (frame >= T.cheekTab) {
    activeTab = "cheeks";
    cursorPos = BLUSH_CURSOR_1;
  }

  if (frame >= T.dragCheekEnd) {
    canvasText = STEP_BLUSH_1;
    cursorPos = BLUSH_CURSOR_2;
    lastDrop = T.dragCheekEnd;
  }

  if (frame >= T.dragCheek2End) {
    canvasText = STEP_BLUSH_2;
    cursorPos = STAR_CURSOR_1;
    lastDrop = T.dragCheek2End;
  }

  if (frame >= T.starTab) {
    activeTab = "symbol";
    cursorPos = STAR_CURSOR_1;
  }

  if (frame >= T.dragStarEnd) {
    canvasText = STEP_STAR_1;
    cursorPos = STAR_CURSOR_2;
    lastDrop = T.dragStarEnd;
  }

  if (frame >= T.dragStar2End) {
    canvasText = STEP_STAR_2;
    cursorPos = ARM_CURSOR;
    lastDrop = T.dragStar2End;
  }

  if (frame >= T.armsTab) {
    activeTab = "arms";
    cursorPos = ARM_CURSOR;
  }

  if (frame >= T.dragArmEnd) {
    canvasText = STEP_ARM;
    cursorPos = FLOWER_CURSOR;
    lastDrop = T.dragArmEnd;
  }

  if (frame >= T.decorTab) {
    activeTab = "decor";
    cursorPos = FLOWER_CURSOR;
  }

  if (frame >= T.dragFlowerEnd) {
    canvasText = STEP_FLOWER;
    cursorPos = SPARK_INDEX;
    lastDrop = T.dragFlowerEnd;
  }

  if (frame >= T.dragSparkEnd) {
    canvasText = STEP_SPARK;
    cursorPos = RING_INDEX;
    lastDrop = T.dragSparkEnd;
  }

  if (frame >= T.dragRingEnd) {
    canvasText = FINAL_KAOMOJI;
    cursorPos = FINAL_KAOMOJI.length;
    lastDrop = T.dragRingEnd;
    activeTab = "decor";
  }

  // 複製完成後再彈一次，對齊拖曳放入的微放大
  if (frame >= T.copyDone) {
    lastDrop = T.copyDone;
  }

  const previewInsert =
    drag === "cardA"
      ? KAOMOJI_A
      : drag === "cardB"
        ? KAOMOJI_B
        : drag === "equals"
          ? PART_EQUALS
          : drag === "cheek"
            ? PART_CHEEK_INSERT
            : drag === "star"
              ? frame >= T.dragStar2Start
                ? PART_STAR
                : PART_STAR_INSERT
              : drag === "arm"
                ? PART_ARM_INSERT
                : drag === "flower"
                  ? PART_FLOWER
                  : drag === "spark"
                    ? PART_SPARK
                    : drag === "ring"
                      ? PART_RING
                      : null;
  const previewCursor =
    drag === "cardA"
      ? 0
      : drag === "cardB"
        ? KAOMOJI_A.length
        : drag === "equals"
          ? COUPLE_HEART_INDEX
          : drag === "cheek" || drag === "star" || drag === "arm" || drag === "flower"
            ? cursorPos
            : drag === "spark"
              ? SPARK_INDEX
              : drag === "ring"
                ? RING_INDEX
                : cursorPos;
  const copyScale =
    frame >= T.copyPress && frame < T.copyDone
      ? interpolate(frame, [T.copyPress, T.copyPress + 6, T.copyDone], [1, 0.94, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const helperOpen = interpolate(frame, [T.scrollUpEnd, T.helperCloseEnd], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return {
    drag,
    dragging,
    scrollY,
    canvasText,
    cursorPos,
    lastDrop,
    activeTab,
    previewInsert,
    previewCursor,
    showHelper: frame >= T.phoneInEnd && frame < T.helperCloseEnd,
    helperOpen,
    helperBlank: frame >= T.phoneInEnd,
    liftedCard: drag === "cardA" ? KAOMOJI_A : drag === "cardB" ? KAOMOJI_B : null,
    liftedPart:
      drag === "equals"
        ? PART_EQUALS
        : drag === "cheek"
          ? PART_CHEEK
          : drag === "star"
            ? PART_STAR
            : drag === "arm"
              ? PART_ARM
              : drag === "flower"
                ? PART_FLOWER
                : drag === "spark"
                  ? PART_SPARK
                  : drag === "ring"
                    ? PART_RING
                    : null,
    copied: frame >= T.copyDone,
    copyScale,
    hideLeadCardText: frame < T.handoffEnd,
    // 已複製後停一下，再讓整支手機模糊淡出
    phoneBlur: interpolate(frame, [T.fadeStart, T.fadeEnd], [0, 28], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    phoneFade: interpolate(frame, [T.fadeStart, T.fadeEnd], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  };
};

// 只在拖曳期間計算手指路徑
const getFinger = (frame: number, scrollY: number, drag: DragKind): Point | null => {
  if (!drag) {
    return null;
  }

  const helper = screenPoint(HELPER_DROP.x, HELPER_DROP.y);
  const canvas = pagePoint(CANVAS_PAGE.x, CANVAS_PAGE.y, scrollY);

  if (drag === "cardA" || drag === "cardB") {
    const cardPage = drag === "cardA" ? CARD_A_PAGE : CARD_B_PAGE;
    const start = pagePoint(cardPage.x, cardPage.y, scrollY);
    const from = drag === "cardA" ? T.dragAStart : T.dragBStart;
    const to = drag === "cardA" ? T.dragAEnd : T.dragBEnd;

    return quadraticPoint(
      clamp01((frame - from) / (to - from)),
      start,
      { x: SCREEN.left + SCREEN.width * 0.42, y: SCREEN.top + SCREEN.height * 0.28 },
      helper,
    );
  }

  const tab =
    drag === "equals" || drag === "star"
      ? "symbol"
      : drag === "cheek"
        ? "cheeks"
        : drag === "arm"
          ? "arms"
          : "decor";
  const value =
    drag === "equals"
      ? PART_EQUALS
      : drag === "cheek"
        ? PART_CHEEK
        : drag === "star"
          ? PART_STAR
          : drag === "arm"
            ? PART_ARM
            : drag === "flower"
              ? PART_FLOWER
              : drag === "spark"
                ? PART_SPARK
                : PART_RING;
  const cheekRange = getCheekDragRange(frame);
  const starRange = getStarDragRange(frame);
  const fromFrame =
    drag === "equals"
      ? T.dragEqStart
      : drag === "cheek"
        ? cheekRange.start
        : drag === "star"
          ? starRange.start
          : drag === "arm"
            ? T.dragArmStart
            : drag === "flower"
              ? T.dragFlowerStart
              : drag === "spark"
                ? T.dragSparkStart
                : T.dragRingStart;
  const toFrame =
    drag === "equals"
      ? T.dragEqEnd
      : drag === "cheek"
        ? cheekRange.end
        : drag === "star"
          ? starRange.end
          : drag === "arm"
            ? T.dragArmEnd
            : drag === "flower"
              ? T.dragFlowerEnd
              : drag === "spark"
                ? T.dragSparkEnd
                : T.dragRingEnd;
  const start = pagePoint(partPoint(partIndex(tab, value)).x, partPoint(partIndex(tab, value)).y, scrollY);

  return quadraticPoint(
    clamp01((frame - fromFrame) / (toFrame - fromFrame)),
    start,
    { x: (start.x + canvas.x) / 2, y: start.y - 80 },
    canvas,
  );
};

// Scene 2：字卡對位後整支手機縮回，再完成混搭、換零件與複製
const Scene2Demo = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const state = getDemoState(frame);
  const camera = getCamera(frame);
  const rawFinger = getFinger(frame, state.scrollY, state.drag);
  const finger = rawFinger ? mapCamera(rawFinger, camera) : null;
  const bounce = snapSpring(frame, fps, state.lastDrop);
  const canvasScale =
    state.lastDrop < 0
      ? 1
      : interpolate(bounce, [0, 1], [1.08, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const phoneOpacity =
    interpolate(frame, [T.overlayHoldEnd, T.phoneInEnd], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) * state.phoneFade;
  const overlayOpacity = frame < T.handoffEnd ? 1 : 0;
  const fingerStart = getDragStart(frame, state.drag);
  const fingerOpacity = finger
    ? interpolate(frame, [fingerStart, fingerStart + 4], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          opacity: phoneOpacity,
          transform: `translate(${camera.tx}px, ${camera.ty}px) scale(${camera.scale})`,
          transformOrigin: "0 0",
        }}
      >
        <PhoneFrame blur={state.phoneBlur}>
          <MobileHome
            scrollY={state.scrollY}
            canvasText={state.canvasText}
            canvasScale={canvasScale}
            cursorPos={state.cursorPos}
            showHelper={state.showHelper}
            helperOpen={state.helperOpen}
            helperBlank={state.helperBlank}
            dragging={state.dragging}
            previewInsert={state.previewInsert}
            previewCursor={state.previewCursor}
            activeTab={state.activeTab}
            liftedPart={state.liftedPart}
            liftedCard={state.liftedCard}
            copied={state.copied}
            copyScale={state.copyScale}
            hideLeadCardText={state.hideLeadCardText}
          />
        </PhoneFrame>
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          opacity: overlayOpacity,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            minHeight: 168,
            width: "100%",
            padding: "0 48px",
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT_KAOMOJI,
            fontSize: INTRO_FONT,
            color: COLORS.text,
            letterSpacing: 1,
            textAlign: "center",
          }}
        >
          <span>{KAOMOJI_A}</span>
        </div>
      </AbsoluteFill>
      {finger && (state.liftedPart || state.previewInsert) ? (
        <div
          style={{
            position: "absolute",
            left: finger.x,
            top: finger.y - 18,
            transform: "translate(-50%, -100%)",
            maxWidth: 320,
            border: "1px solid #171717",
            background: "#FFFFFF",
            boxShadow: "0 1px 2px rgba(0,0,0,0.06)",
            padding: "8px 12px",
            fontFamily: FONT_KAOMOJI,
            fontSize: (state.liftedPart ?? state.previewInsert ?? "").length > 10 ? 14 : 18,
            color: "#171717",
            textAlign: "center",
          }}
        >
          {state.liftedPart ?? state.previewInsert}
        </div>
      ) : null}
      {finger ? <FingerDot point={finger} opacity={fingerOpacity} pressed /> : null}
    </AbsoluteFill>
  );
};

export default Scene2Demo;
