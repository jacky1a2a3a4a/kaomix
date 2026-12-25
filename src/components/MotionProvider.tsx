"use client";

// React
import type { ReactNode } from "react";

// Third-party
import { MotionConfig } from "motion/react";

type MotionProviderProps = {
  children: ReactNode;
};

// 全站動畫設定：跟隨系統的減少動態效果
const MotionProvider = (props: MotionProviderProps) => (
  <MotionConfig reducedMotion="user">{props.children}</MotionConfig>
);

export default MotionProvider;
