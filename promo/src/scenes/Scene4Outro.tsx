// Remotion
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Utils & Configs
import { COLORS, FONT_UI, snapSpring } from "../theme";

const TITLE = "最自由的顏文字組合網站 kaomix.com";
const TITLE_GRAY = "#8a8a8a";
const TYPE_START = 68;
const TYPE_STEP = 4;
export const LOCKUP_START = 32;
const LOCKUP_END = 62;

// 標題每個字打出的幀，供鍵盤聲對位
export const OUTRO_TYPE_FRAMES = Array.from(
  { length: TITLE.length },
  (_, index) => TYPE_START + index * TYPE_STEP,
);
const LOGO_X = -134;
const WORDMARK_LEFT = 212;

// 依幀數取出標題已打出的字
const getTypedTitle = (frame: number) => {
  if (frame < TYPE_START) {
    return "";
  }

  const count = Math.min(TITLE.length, Math.floor((frame - TYPE_START) / TYPE_STEP) + 1);
  return TITLE.slice(0, count);
};

// Scene 4：熊 logo 出現後左移，標準字出現，下方標題以打字方式呈現
const Scene4Outro = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoIn = snapSpring(frame, fps, 0);
  const lockup = interpolate(frame, [LOCKUP_START, LOCKUP_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const typedTitle = getTypedTitle(frame);
  const typing = frame >= TYPE_START && typedTitle.length < TITLE.length;
  const caretOn = Math.floor(frame / 10) % 2 === 0;
  const logoX = interpolate(lockup, [0, 1], [0, LOGO_X], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wordmarkOpacity = interpolate(lockup, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wordmarkScale = interpolate(lockup, [0, 1], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
          position: "relative",
          width: 520,
          height: 148,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: logoIn,
          transform: `scale(${interpolate(logoIn, [0, 1], [0.86, 1])})`,
        }}
      >
        <div
          style={{
            position: "relative",
            width: 132,
            height: 128,
            transform: `translateX(${logoX}px)`,
          }}
        >
          <Img src={staticFile("logo.svg")} style={{ width: 132, height: 128 }} />
        </div>
        <Img
          src={staticFile("wordmark.svg")}
          style={{
            position: "absolute",
            left: WORDMARK_LEFT,
            width: 248,
            height: "auto",
            opacity: wordmarkOpacity,
            transform: `scale(${wordmarkScale})`,
            transformOrigin: "left center",
          }}
        />
      </div>
      <div
        style={{
          marginTop: 36,
          minHeight: 52,
          padding: "0 48px",
          boxSizing: "border-box",
          fontFamily: FONT_UI,
          fontSize: 36,
          color: TITLE_GRAY,
          letterSpacing: 0.5,
          textAlign: "center",
        }}
      >
        <span style={{ position: "relative" }}>
          {typedTitle}
          <span
            style={{
              position: "absolute",
              left: "100%",
              top: "50%",
              width: 2,
              height: 32,
              marginLeft: 4,
              transform: "translateY(-50%)",
              background: TITLE_GRAY,
              opacity: typing && caretOn ? 1 : 0,
            }}
          />
        </span>
      </div>
    </AbsoluteFill>
  );
};

export default Scene4Outro;
