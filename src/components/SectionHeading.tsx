"use client";

// React
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type SectionHeadingProps = {
  as?: "h1" | "h2";
  title: string;
  hint: string;
  helpLabel: string;
  titleClassName?: string;
  trailing?: ReactNode;
};

// 區塊標題列：點標題可打開說明浮動視窗
const SectionHeading = (props: SectionHeadingProps) => {
  const headingId = useId();
  const hintId = useId();
  const titleButtonRef = useRef<HTMLButtonElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const HeadingTag = props.as ?? "h2";
  const titleClassName = props.titleClassName ?? "text-xl font-semibold";

  // 切換說明浮動視窗
  const handleToggleHelp = () => {
    setOpen((current) => !current);
  };

  // 點外側或按 Esc 時關閉說明
  useEffect(() => {
    if (!open) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      const clickedTitle = Boolean(titleButtonRef.current?.contains(target));
      const clickedHint = Boolean(hintRef.current?.contains(target));

      if (!clickedTitle && !clickedHint) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("pointerdown", handlePointerDown, true);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown, true);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div className="flex items-start justify-between gap-3">
      <div className="relative flex min-w-0 items-center gap-2">
        <HeadingTag id={headingId} className={titleClassName}>
          <button
            ref={titleButtonRef}
            type="button"
            aria-expanded={open}
            aria-controls={hintId}
            title={props.helpLabel}
            onClick={handleToggleHelp}
            className="min-h-11 text-left"
          >
            {props.title}
          </button>
        </HeadingTag>
        {open ? (
          <div
            ref={hintRef}
            id={hintId}
            role="dialog"
            aria-labelledby={headingId}
            className="absolute left-0 top-full z-20 mt-2 w-[min(20rem,calc(100vw-2rem))] border border-neutral-300 bg-white p-3 text-sm text-neutral-600"
          >
            {props.hint}
          </div>
        ) : null}
      </div>
      {props.trailing}
    </div>
  );
};

export default SectionHeading;
