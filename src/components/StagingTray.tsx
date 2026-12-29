"use client";

// React
import { type PointerEvent } from "react";

// Components
import CopiedMark from "@/components/CopiedMark";
import SectionHeading from "@/components/SectionHeading";

// Hooks
import { useCopiedFeedback } from "@/hooks/use-copied-feedback";

// Utils & Configs
import { trackEvent } from "@/lib/analytics";
import { copyText } from "@/lib/clipboard";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";

type StagingTrayProps = {
  dictionary: Dictionary;
  items: string[];
  onClear: () => void;
  onCopied?: (text: string) => void;
  onItemPointerDown?: (text: string, event: PointerEvent<HTMLButtonElement>) => void;
  consumeDragClick?: () => boolean;
};

// 隨手剪貼托盤：換行排列，點選即複製
const StagingTray = (props: StagingTrayProps) => {
  const copied = useCopiedFeedback<string>();

  // 短按：只複製；拖移後略過 click
  const handleItemClick = async (item: string) => {
    if (props.consumeDragClick?.()) {
      return;
    }

    const ok = await copyText(item);

    if (!ok) {
      return;
    }

    props.onCopied?.(item);
    copied.flash(item);
    trackEvent("copy_kaomoji", { origin: "tray", view_mode: "default" });
  };

  return (
    <section className="border border-neutral-300 p-4">
      <SectionHeading
        title={props.dictionary.home.trayTitle}
        hint={props.dictionary.home.trayHint}
        helpLabel={props.dictionary.help.open}
        trailing={
          <button
            type="button"
            onClick={props.onClear}
            className="min-h-11 border border-neutral-400 px-3 text-sm"
          >
            {props.dictionary.tray.clear}
          </button>
        }
      />
      {props.items.length === 0 ? (
        <div className="mt-4 border border-dashed border-neutral-300 px-3 py-4 text-sm text-neutral-600">
          {props.dictionary.home.trayEmpty}
        </div>
      ) : (
        <ul className="mt-4 flex flex-wrap justify-center gap-2">
          {props.items.map((item) => {
            const copiedActive = copied.isActive(item);

            return (
              <li key={item}>
                <button
                  type="button"
                  onPointerDown={(event) => props.onItemPointerDown?.(item, event)}
                  onClick={() => handleItemClick(item)}
                  className={`kaopop-tray-drag-source relative inline-flex min-h-11 items-center overflow-hidden border px-3 text-sm ${
                    copiedActive
                      ? "border-neutral-900 bg-neutral-900 text-white"
                      : "border-neutral-300"
                  }`}
                >
                  <span className={copiedActive ? "invisible" : undefined}>{item}</span>
                  <CopiedMark
                    overlay
                    show={copiedActive}
                    label={props.dictionary.home.wallCopied}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};

export default StagingTray;
