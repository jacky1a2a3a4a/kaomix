// Remotion
import { AbsoluteFill, useCurrentFrame } from "remotion";

// Utils & Configs
import { COLORS, FONT_KAOMOJI } from "../theme";

const LINES = [
  { text: "(^o^)", size: 92 },
  { text: "(´▽`)", size: 92 },
  { text: "ヽ(^o^)ノ", size: 92 },
  { text: "(つ˶˘ ³˘)つ♡", size: 92 },
] as const;

const CARET_IN = 30;
const TYPE_FRAMES = 5;
const REWIND_FRAMES = 3;
const THIRD_REWIND_FRAMES = 2;
const FAST_TYPE_FRAMES = 2;
const FAST_REWIND_FRAMES = 1;
const FIRST_PAUSE = 50;
const PAUSE = 36;
const FOURTH_PAUSE = 81;
const GAP = 12;

type IntroBeat = {
  start: number;
  end: number;
  kind: "caret" | "type" | "pause" | "rewind" | "gap" | "hold";
  text: string;
  size: number;
  step: number;
};

// 第三組加快倒回，第四組加快打字與倒回
const getStepFrames = (index: number, kind: "type" | "rewind") => {
  if (index === 3) {
    return kind === "type" ? FAST_TYPE_FRAMES : FAST_REWIND_FRAMES;
  }

  if (index === 2 && kind === "rewind") {
    return THIRD_REWIND_FRAMES;
  }

  return kind === "type" ? TYPE_FRAMES : REWIND_FRAMES;
};

// 依打字、停頓、倒回排出 Scene 1 時間軸
const buildIntroBeats = () => {
  const beats: IntroBeat[] = [];
  let cursor = 0;

  const push = (
    kind: IntroBeat["kind"],
    duration: number,
    text: string,
    size: number,
    step: number,
  ) => {
    beats.push({ start: cursor, end: cursor + duration, kind, text, size, step });
    cursor += duration;
  };

  push("caret", CARET_IN, "", LINES[0].size, TYPE_FRAMES);

  LINES.forEach((line, index) => {
    const typeStep = getStepFrames(index, "type");
    const rewindStep = getStepFrames(index, "rewind");

    push("type", line.text.length * typeStep, line.text, line.size, typeStep);
    push(
      "pause",
      index === 0 || index === 2 ? FIRST_PAUSE : index === 3 ? FOURTH_PAUSE : PAUSE,
      line.text,
      line.size,
      typeStep,
    );

    if (index < LINES.length - 1) {
      push("rewind", line.text.length * rewindStep, line.text, line.size, rewindStep);
      push("gap", GAP, "", line.size, typeStep);
    }
  });

  return { beats, duration: cursor };
};

const INTRO_TIMELINE = buildIntroBeats();

export const INTRO_FRAMES = INTRO_TIMELINE.duration;

// 打字與倒回時每個字出現／消失的幀，供鍵盤聲對位
export const INTRO_KEY_FRAMES = INTRO_TIMELINE.beats.flatMap((beat) => {
  if (beat.kind !== "type" && beat.kind !== "rewind") {
    return [];
  }

  return Array.from(
    { length: beat.text.length },
    (_, index) => beat.start + index * beat.step,
  );
});

// 依目前幀數取出正在顯示的文字與光標
const getIntroState = (frame: number) => {
  const beat =
    INTRO_TIMELINE.beats.find((item) => frame < item.end) ??
    INTRO_TIMELINE.beats[INTRO_TIMELINE.beats.length - 1];
  const local = Math.max(0, frame - beat.start);

  if (beat.kind === "type") {
    const count = Math.min(beat.text.length, Math.floor(local / beat.step) + 1);
    return { text: beat.text.slice(0, count), caret: true, size: beat.size };
  }

  if (beat.kind === "rewind") {
    const removed = Math.min(beat.text.length, Math.floor(local / beat.step) + 1);
    return {
      text: beat.text.slice(0, Math.max(0, beat.text.length - removed)),
      caret: true,
      size: beat.size,
    };
  }

  if (beat.kind === "pause" || beat.kind === "caret" || beat.kind === "gap" || beat.kind === "hold") {
    return { text: beat.text, caret: true, size: beat.size };
  }

  return { text: beat.text, caret: true, size: beat.size };
};

// Scene 1：光標閃爍後逐字打出顏文字，每組停頓後再倒回打下一個
const Scene1Intro = () => {
  const frame = useCurrentFrame();
  const current = getIntroState(frame);
  const caretOn = Math.floor(frame / 16) % 2 === 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.background,
        justifyContent: "center",
        alignItems: "center",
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
          fontSize: current.size,
          color: COLORS.text,
          letterSpacing: 1,
          textAlign: "center",
        }}
      >
        <span style={{ position: "relative" }}>
          {current.text}
          <span
            style={{
              position: "absolute",
              left: "100%",
              top: "50%",
              width: 4,
              height: 78,
              marginLeft: 6,
              transform: "translateY(-50%)",
              background: COLORS.text,
              opacity: current.caret && caretOn ? 1 : 0,
            }}
          />
        </span>
      </div>
    </AbsoluteFill>
  );
};

export default Scene1Intro;
