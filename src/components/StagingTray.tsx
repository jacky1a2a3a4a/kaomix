"use client";

// React
import { useState, type PointerEvent } from "react";

// Components
import SectionHeading from "@/components/SectionHeading";

// Utils & Configs
import { copyText } from "@/lib/clipboard";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";

const COPIED_MS = 1600;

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
  const [copiedText, setCopiedText] = useState<string | null>(null);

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
    setCopiedText(item);
    window.setTimeout(() => {
      setCopiedText((current) => (current === item ? null : current));
    }, COPIED_MS);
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
        <ul className="mt-4 flex flex-wrap gap-2">
          {props.items.map((item) => (
            <li key={item}>
              <button
                type="button"
                onPointerDown={(event) => props.onItemPointerDown?.(item, event)}
                onClick={() => handleItemClick(item)}
                className="kaopop-tray-drag-source inline-flex min-h-11 items-center border border-neutral-300 px-3 text-sm"
              >
                {copiedText === item ? props.dictionary.canvas.copied : item}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default StagingTray;
