// Utils & Configs
import { FPS } from "./theme";

// 把秒數換成目前 composition 的幀
const toFrames = (seconds: number) => Math.round(seconds * FPS);

export const AUDIO_SRC = {
  bgm: "audio/bgm/alex-morgan-no-copyright-music-578487.mp3",
  keyboard: "audio/sfx/keyboard-tap.wav",
  popLow: "audio/sfx/universfield-bubble-pop-293342.mp3",
  popHigh: "audio/sfx/universfield-bubble-pop-05-323639.mp3",
  chime: "audio/sfx/soundshelfstudio-ui-chime-confirm-567486.mp3",
  click: "audio/sfx/cork-pop.wav",
  zoom: "audio/sfx/universfield-soft-notification-131438.mp3",
} as const;

export const AUDIO_VOLUME = {
  bgm: 0.32,
  keyboard: 1,
  pop: 0.55,
  wallPop: 0.38,
  click: 0.45,
  chime: 0.5,
  zoom: 0.55,
} as const;

export const BGM_FADE_IN_FRAMES = 16;

// 已從 22.7 秒原始檔剪出的單鍵，長度約 0.03 秒
export const KEY_SLICE = {
  trimBefore: 0,
  durationInFrames: 3,
} as const;

// 已從原始檔兩段 cork pop 中取出第一段，長度約 0.17 秒
export const CLICK_SLICE = {
  trimBefore: 0,
  durationInFrames: 10,
} as const;

export const POP_LOW_SLICE = {
  trimBefore: toFrames(0.1),
  durationInFrames: 12,
} as const;

export const POP_HIGH_SLICE = {
  trimBefore: toFrames(0.175),
  durationInFrames: 14,
} as const;

// 確認鈴聲開頭幾乎立刻出聲，保留尾音到大約 1.3 秒
export const CHIME_SLICE = {
  trimBefore: 0,
  durationInFrames: toFrames(1.3),
} as const;

// 裁掉通知聲開頭靜音，讓縮小開始時就聽到聲音
export const ZOOM_SLICE = {
  trimBefore: toFrames(0.17),
  durationInFrames: toFrames(0.5),
} as const;

export const POP_SLICES = [POP_LOW_SLICE, POP_HIGH_SLICE] as const;
export const POP_SRCS = [AUDIO_SRC.popLow, AUDIO_SRC.popHigh] as const;

// 依索引交替兩種 pop
export const getPopCue = (index: number) => {
  const slice = POP_SLICES[index % POP_SLICES.length];

  return {
    src: POP_SRCS[index % POP_SRCS.length],
    trimBefore: slice.trimBefore,
    durationInFrames: slice.durationInFrames,
  };
};
