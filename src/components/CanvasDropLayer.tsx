"use client";

// Types
import type { CanvasDragSession } from "@/lib/canvas-drag";

type CanvasDropLayerProps = {
  session: CanvasDragSession | null;
};

// 拖移中跟隨指標的零件浮層
const CanvasDropLayer = (props: CanvasDropLayerProps) => {
  if (!props.session) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed z-40 -translate-x-1/2 -translate-y-[120%] border border-neutral-900 bg-white px-3 py-2 text-lg shadow-sm"
      style={{ left: props.session.x, top: props.session.y }}
    >
      {props.session.payload.label}
    </div>
  );
};

export default CanvasDropLayer;
