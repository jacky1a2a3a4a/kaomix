// Remotion
import { Composition } from "remotion";

// Components
import KaomixPromo from "./Composition";

// Scenes
import { INTRO_FRAMES } from "./scenes/Scene1Intro";

// Utils & Configs
import { FPS, HEIGHT, SCENE, WIDTH } from "./theme";

import "./index.css";

const DURATION_IN_FRAMES =
  INTRO_FRAMES + SCENE.demo + SCENE.wall + SCENE.outro - SCENE.wallOverlap;

// 註冊 1080x1920、60fps 的主 Composition，總長依各場景節奏加總
const RemotionRoot = () => {
  return (
    <Composition
      id="KaomixPromo"
      component={KaomixPromo}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};

export default RemotionRoot;
