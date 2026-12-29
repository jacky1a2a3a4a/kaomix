"use client";

// Utils & Configs
import { getDragHotspot, type CanvasDragSession } from "@/lib/canvas-drag";

type CanvasDropLayerProps = {
  session: CanvasDragSession | null;
};

// 拖移中跟隨熱點的零件浮層
const CanvasDropLayer = (props: CanvasDropLayerProps) => {
  if (!props.session) {
    return null;
  }

  const hotspot = getDragHotspot(
    props.session.x,
    props.session.y,
    props.session.pointerType,
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed z-40 max-w-[min(20rem,calc(100vw-1.5rem))] -translate-x-1/2 -translate-y-[calc(100%+0.75rem)] wrap-anywhere border border-neutral-900 bg-white px-3 py-2 text-lg shadow-sm"
      style={{ left: hotspot.x, top: Math.max(hotspot.y, 12) }}
    >
      {props.session.payload.label}
    </div>
  );
};

export default CanvasDropLayer;
