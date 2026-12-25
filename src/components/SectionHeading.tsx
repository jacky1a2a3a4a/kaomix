"use client";

// React
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

const DESKTOP_HELP_QUERY = "(min-width: 768px)";

type SectionHeadingProps = {
  as?: "h1" | "h2";
  title: string;
  hint: string;
  helpLabel: string;
  titleClassName?: string;
  trailing?: ReactNode;
};

// 判斷目前是否為電腦版說明互動
const isDesktopHelp = () => window.matchMedia(DESKTOP_HELP_QUERY).matches;

// 區塊標題列：電腦版滑過標題顯示說明，手機則點擊打開
const SectionHeading = (props: SectionHeadingProps) => {
  const headingId = useId();
  const hintId = useId();
  const titleButtonRef = useRef<HTMLButtonElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const HeadingTag = props.as ?? "h2";
  const titleClassName = props.titleClassName ?? "text-xl font-semibold";

  // 切換說明浮動視窗；電腦版點擊只負責打開，避免和 hover 互相關掉
  const handleToggleHelp = () => {
    if (isDesktopHelp()) {
      setOpen(true);
      return;
    }

    setOpen((current) => !current);
  };

  // 電腦版滑入標題區時顯示說明
  const handleHelpEnter = () => {
    if (isDesktopHelp()) {
      setOpen(true);
    }
  };

  // 電腦版離開標題與說明卡時收合
  const handleHelpLeave = () => {
    if (isDesktopHelp()) {
      setOpen(false);
    }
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
      <div
        className="relative flex min-w-0 items-center gap-2"
        onMouseEnter={handleHelpEnter}
        onMouseLeave={handleHelpLeave}
      >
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
          <div className="absolute left-0 top-full z-20 pt-2">
            <div
              ref={hintRef}
              id={hintId}
              role="dialog"
              aria-labelledby={headingId}
              className="w-[min(20rem,calc(100vw-2rem))] whitespace-pre-line border border-neutral-300 bg-white p-3 text-sm text-neutral-600"
            >
              {props.hint}
            </div>
          </div>
        ) : null}
      </div>
      {props.trailing}
    </div>
  );
};

export default SectionHeading;
