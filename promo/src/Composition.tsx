// Remotion
import { AbsoluteFill, Sequence } from "remotion";

// Components
import Soundtrack from "./components/Soundtrack";

// Scenes
import Scene1Intro, { INTRO_FRAMES } from "./scenes/Scene1Intro";
import Scene2Demo from "./scenes/Scene2Demo";
import Scene3Wall from "./scenes/Scene3Wall";
import Scene4Outro from "./scenes/Scene4Outro";

// Utils & Configs
import { COLORS, SCENE } from "./theme";

const SCENE2_FROM = INTRO_FRAMES;
const SCENE3_FROM = INTRO_FRAMES + SCENE.demo - SCENE.wallOverlap;
const SCENE4_FROM = SCENE3_FROM + SCENE.wall;

// 直式宣傳片：Scene 2 模糊期間疊上 Scene 3，其餘場景依序銜接
const KaomixPromo = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
      <Sequence durationInFrames={INTRO_FRAMES} name="Scene1Intro">
        <Scene1Intro />
      </Sequence>
      <Sequence from={SCENE2_FROM} durationInFrames={SCENE.demo} name="Scene2Demo">
        <Scene2Demo />
      </Sequence>
      <Sequence from={SCENE3_FROM} durationInFrames={SCENE.wall} name="Scene3Wall">
        <Scene3Wall />
      </Sequence>
      <Sequence from={SCENE4_FROM} durationInFrames={SCENE.outro} name="Scene4Outro">
        <Scene4Outro />
      </Sequence>
      <Soundtrack />
    </AbsoluteFill>
  );
};

export default KaomixPromo;
