// Remotion
import {
  Html5Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";

// Scenes
import { INTRO_FRAMES, INTRO_KEY_FRAMES } from "../scenes/Scene1Intro";
import { DEMO_T } from "../scenes/Scene2Demo";
import { WALL_FADE_START, WALL_POP_FRAMES } from "../scenes/Scene3Wall";
import { LOCKUP_START, OUTRO_TYPE_FRAMES } from "../scenes/Scene4Outro";

// Utils & Configs
import {
  AUDIO_SRC,
  AUDIO_VOLUME,
  BGM_FADE_IN_FRAMES,
  CLICK_SLICE,
  getPopCue,
  CHIME_SLICE,
  KEY_SLICE,
  ZOOM_SLICE,
} from "../audio";
import { SCENE } from "../theme";

const SCENE2_FROM = INTRO_FRAMES;
const SCENE3_FROM = INTRO_FRAMES + SCENE.demo - SCENE.wallOverlap;
const SCENE4_FROM = SCENE3_FROM + SCENE.wall;
const BGM_FROM = SCENE2_FROM + DEMO_T.zoomOutEnd;
const BGM_DURATION = SCENE4_FROM - BGM_FROM;
const BGM_FADE_OUT_START = SCENE3_FROM + WALL_FADE_START - BGM_FROM;

const DROP_FRAMES = [
  DEMO_T.dragAEnd,
  DEMO_T.dragBEnd,
  DEMO_T.dragEqEnd,
  DEMO_T.dragCheekEnd,
  DEMO_T.dragCheek2End,
  DEMO_T.dragStarEnd,
  DEMO_T.dragStar2End,
  DEMO_T.dragArmEnd,
  DEMO_T.dragFlowerEnd,
  DEMO_T.dragSparkEnd,
  DEMO_T.dragRingEnd,
] as const;

const COPY_POP = getPopCue(DROP_FRAMES.length);
const LOGO_POP = getPopCue(0);

type SfxCueProps = {
  from: number;
  src: string;
  trimBefore: number;
  durationInFrames: number;
  volume: number;
  name: string;
};

type BgmTrackProps = {
  durationInFrames: number;
};

// 單次音效：用 Sequence 對準畫面幀，並裁掉檔頭靜音
const SfxCue = (props: SfxCueProps) => (
  <Sequence
    from={props.from}
    durationInFrames={props.durationInFrames}
    layout="none"
    name={props.name}
  >
    <Html5Audio
      src={staticFile(props.src)}
      trimBefore={props.trimBefore}
      durationInFrames={props.durationInFrames}
      volume={props.volume}
    />
  </Sequence>
);

// 背景音樂：手機縮回正常大小後淡入，Scene 3 淡出時一起收掉
const BgmTrack = (props: BgmTrackProps) => {
  const frame = useCurrentFrame();
  const volume = interpolate(
    frame,
    [0, BGM_FADE_IN_FRAMES, BGM_FADE_OUT_START, props.durationInFrames],
    [0, AUDIO_VOLUME.bgm, AUDIO_VOLUME.bgm, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <Html5Audio src={staticFile(AUDIO_SRC.bgm)} volume={volume} name="BGM" />
  );
};

// 全片音軌：BGM、打字、手機縮小、點卡、放入、複製、卡片牆、logo 與標準字鈴聲
const Soundtrack = () => {
  return (
    <>
      <Sequence
        from={BGM_FROM}
        durationInFrames={BGM_DURATION}
        layout="none"
        name="BGM"
      >
        <BgmTrack durationInFrames={BGM_DURATION} />
      </Sequence>
      {INTRO_KEY_FRAMES.map((frame) => (
        <SfxCue
          key={`intro-key-${frame}`}
          from={frame}
          src={AUDIO_SRC.keyboard}
          trimBefore={KEY_SLICE.trimBefore}
          durationInFrames={KEY_SLICE.durationInFrames}
          volume={AUDIO_VOLUME.keyboard}
          name="Keyboard"
        />
      ))}
      <SfxCue
        from={SCENE2_FROM + DEMO_T.zoomHoldEnd}
        src={AUDIO_SRC.zoom}
        trimBefore={ZOOM_SLICE.trimBefore}
        durationInFrames={ZOOM_SLICE.durationInFrames}
        volume={AUDIO_VOLUME.zoom}
        name="Phone zoom"
      />
      <SfxCue
        from={SCENE2_FROM + DEMO_T.dragAStart}
        src={AUDIO_SRC.click}
        trimBefore={CLICK_SLICE.trimBefore}
        durationInFrames={CLICK_SLICE.durationInFrames}
        volume={AUDIO_VOLUME.click}
        name="Card cork"
      />
      <SfxCue
        from={SCENE2_FROM + DEMO_T.dragBStart}
        src={AUDIO_SRC.click}
        trimBefore={CLICK_SLICE.trimBefore}
        durationInFrames={CLICK_SLICE.durationInFrames}
        volume={AUDIO_VOLUME.click}
        name="Card cork"
      />
      {DROP_FRAMES.map((frame, index) => {
        const pop = getPopCue(index);

        return (
          <SfxCue
            key={`drop-${frame}`}
            from={SCENE2_FROM + frame}
            src={pop.src}
            trimBefore={pop.trimBefore}
            durationInFrames={pop.durationInFrames}
            volume={AUDIO_VOLUME.pop}
            name="Drop pop"
          />
        );
      })}
      <SfxCue
        from={SCENE2_FROM + DEMO_T.copyPress}
        src={COPY_POP.src}
        trimBefore={COPY_POP.trimBefore}
        durationInFrames={COPY_POP.durationInFrames}
        volume={AUDIO_VOLUME.pop}
        name="Copy pop"
      />
      {WALL_POP_FRAMES.map((frame, index) => {
        const pop = getPopCue(index);

        return (
          <SfxCue
            key={`wall-${frame}-${index}`}
            from={SCENE3_FROM + frame}
            src={pop.src}
            trimBefore={pop.trimBefore}
            durationInFrames={pop.durationInFrames}
            volume={AUDIO_VOLUME.wallPop}
            name="Wall pop"
          />
        );
      })}
      <SfxCue
        from={SCENE4_FROM}
        src={LOGO_POP.src}
        trimBefore={LOGO_POP.trimBefore}
        durationInFrames={LOGO_POP.durationInFrames}
        volume={AUDIO_VOLUME.pop}
        name="Logo pop"
      />
      <SfxCue
        from={SCENE4_FROM + LOCKUP_START}
        src={AUDIO_SRC.chime}
        trimBefore={CHIME_SLICE.trimBefore}
        durationInFrames={CHIME_SLICE.durationInFrames}
        volume={AUDIO_VOLUME.chime}
        name="Wordmark chime"
      />
      {OUTRO_TYPE_FRAMES.map((frame) => (
        <SfxCue
          key={`outro-key-${frame}`}
          from={SCENE4_FROM + frame}
          src={AUDIO_SRC.keyboard}
          trimBefore={KEY_SLICE.trimBefore}
          durationInFrames={KEY_SLICE.durationInFrames}
          volume={AUDIO_VOLUME.keyboard}
          name="Keyboard"
        />
      ))}
    </>
  );
};

export default Soundtrack;
