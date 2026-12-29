"use client";

// React
import { useEffect, useId, useRef } from "react";

// Utils & Configs
import { interpolate } from "@/lib/seo";
import { FAVORITES_LIMIT } from "@/lib/storage";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";

type SaveLimitModalProps = {
  dictionary: Dictionary;
  open: boolean;
  items: string[];
  pendingText: string;
  onRemove: (text: string) => void;
  onClose: () => void;
};

// 實驗成果已滿時，在彈出視窗內刪除舊項目並保留目前畫布
const SaveLimitModal = (props: SaveLimitModalProps) => {
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // 關閉彈出視窗
  const handleClose = () => {
    props.onClose();
  };

  // 打開時鎖住捲動，並把焦點放到關閉鈕
  useEffect(() => {
    if (!props.open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        props.onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [props.open, props.onClose]);

  if (!props.open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <button
        type="button"
        aria-label={props.dictionary.saved.limitClose}
        className="absolute inset-0 bg-neutral-900/40"
        onClick={handleClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex max-h-[min(36rem,calc(100vh-2rem))] w-full max-w-md flex-col border border-neutral-300 bg-white p-4"
      >
        <div className="flex items-start justify-between gap-3">
          <h2 id={titleId} className="text-xl font-semibold">
            {props.dictionary.saved.limitTitle}
          </h2>
          <p className="shrink-0 pt-1 text-sm text-neutral-600">
            {interpolate(props.dictionary.saved.count, {
              count: String(props.items.length),
              limit: String(FAVORITES_LIMIT),
            })}
          </p>
        </div>
        <p className="mt-2 text-sm text-neutral-600">{props.dictionary.saved.limitBody}</p>
        {props.pendingText ? (
          <p className="mt-3 wrap-anywhere text-center text-sm">{props.pendingText}</p>
        ) : null}
        <ul className="mt-4 flex min-h-0 flex-1 flex-wrap content-start gap-2 overflow-y-auto">
          {props.items.map((item) => (
            <li
              key={item}
              className="inline-flex min-h-11 max-w-full items-stretch overflow-hidden border border-neutral-300"
            >
              <span className="inline-flex min-h-11 items-center wrap-anywhere px-3 text-sm">
                {item}
              </span>
              <button
                type="button"
                onClick={() => props.onRemove(item)}
                className="inline-flex min-h-11 shrink-0 items-center border-l border-neutral-300 px-3 text-sm"
              >
                {props.dictionary.saved.remove}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-end">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={handleClose}
            className="min-h-11 border border-neutral-900 bg-neutral-900 px-3 text-sm text-white"
          >
            {props.dictionary.saved.limitClose}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SaveLimitModal;
