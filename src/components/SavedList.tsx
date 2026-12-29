"use client";

// Components
import CopiedMark from "@/components/CopiedMark";

// Hooks
import { useCopiedFeedback } from "@/hooks/use-copied-feedback";

// Utils & Configs
import { trackEvent } from "@/lib/analytics";
import { copyText } from "@/lib/clipboard";
import { interpolate } from "@/lib/seo";
import { FAVORITES_LIMIT } from "@/lib/storage";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";

type SavedListProps = {
  dictionary: Dictionary;
  title: string;
  empty: string;
  items: string[];
  onRemove?: (text: string) => void;
};

// 實驗成果清單
const SavedList = (props: SavedListProps) => {
  const copied = useCopiedFeedback<string>();

  // 複製清單中的顏文字
  const handleCopy = async (text: string) => {
    const ok = await copyText(text);

    if (!ok) {
      return;
    }

    copied.flash(text);
    trackEvent("copy_kaomoji", { origin: "saved", view_mode: "default" });
  };

  return (
    <section className="border border-neutral-300 p-4">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-xl font-semibold">{props.title}</h2>
        <p className="shrink-0 pt-1 text-sm text-neutral-600">
          {interpolate(props.dictionary.saved.count, {
            count: String(props.items.length),
            limit: String(FAVORITES_LIMIT),
          })}
        </p>
      </div>
      {props.items.length === 0 ? (
        <p className="mt-2 text-sm text-neutral-600">{props.empty}</p>
      ) : (
        <ul className="mt-4 flex flex-wrap gap-2">
          {props.items.map((item) => {
            const copiedActive = copied.isActive(item);

            return (
              <li
                key={item}
                className={`inline-flex min-h-11 items-stretch overflow-hidden border ${
                  copiedActive
                    ? "border-neutral-900 bg-neutral-900 text-white"
                    : "border-neutral-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleCopy(item)}
                  className="relative inline-flex min-h-11 items-center overflow-hidden px-3 text-sm"
                >
                  <span className={copiedActive ? "invisible" : undefined}>{item}</span>
                  <CopiedMark
                    overlay
                    show={copiedActive}
                    label={props.dictionary.home.wallCopied}
                  />
                </button>
                {props.onRemove ? (
                  <button
                    type="button"
                    onClick={() => props.onRemove?.(item)}
                    className={`inline-flex min-h-11 items-center border-l px-3 text-sm ${
                      copiedActive
                        ? "border-neutral-500 text-white"
                        : "border-neutral-300"
                    }`}
                  >
                    {props.dictionary.saved.remove}
                  </button>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};

export default SavedList;
