"use client";

// React
import { useState } from "react";

// Next.js
import Link from "next/link";

// Hooks
import { useStoredList } from "@/hooks/use-stored-list";

// Utils & Configs
import { copyText } from "@/lib/clipboard";
import { getLocalizedPath } from "@/i18n/config";
import { STORAGE_KEYS } from "@/lib/storage";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/types/kaomoji";

const COPIED_MS = 1600;

type SavedLibraryProps = {
  locale: Locale;
  dictionary: Dictionary;
};

type SavedListProps = {
  locale: Locale;
  dictionary: Dictionary;
  title: string;
  empty: string;
  items: string[];
  onRemove?: (text: string) => void;
};

// 收藏或最近使用清單
const SavedList = (props: SavedListProps) => {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // 複製清單中的顏文字
  const handleCopy = async (text: string) => {
    const ok = await copyText(text);

    if (!ok) {
      return;
    }

    setCopiedText(text);
    window.setTimeout(() => {
      setCopiedText((current) => (current === text ? null : current));
    }, COPIED_MS);
  };

  return (
    <section className="border border-neutral-300 p-4">
      <h2 className="font-semibold">{props.title}</h2>
      {props.items.length === 0 ? (
        <p className="mt-2 text-sm text-neutral-600">{props.empty}</p>
      ) : (
        <ul className="mt-4 flex flex-wrap gap-3">
          {props.items.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 border border-neutral-300 px-3 py-2"
            >
              <button
                type="button"
                onClick={() => handleCopy(item)}
                className="min-h-11 px-1 text-left"
              >
                {copiedText === item ? props.dictionary.canvas.copied : item}
              </button>
              <Link
                href={`${getLocalizedPath(props.locale)}?k=${encodeURIComponent(item)}`}
                className="inline-flex min-h-11 min-w-11 items-center justify-center border border-neutral-300 px-3 text-sm"
              >
                {props.dictionary.saved.load}
              </Link>
              {props.onRemove ? (
                <button
                  type="button"
                  onClick={() => props.onRemove?.(item)}
                  className="min-h-11 border border-neutral-300 px-3 text-sm"
                >
                  {props.dictionary.saved.remove}
                </button>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

// 收藏頁：讀取本機收藏夾與最近使用
const SavedLibrary = (props: SavedLibraryProps) => {
  const [favorites, setFavorites] = useStoredList(STORAGE_KEYS.favorites);
  const [recent] = useStoredList(STORAGE_KEYS.recent);

  // 從收藏夾移除一筆
  const handleRemoveFavorite = (text: string) => {
    setFavorites(favorites.filter((item) => item !== text));
  };

  return (
    <main className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold">{props.dictionary.saved.title}</h1>
      <SavedList
        locale={props.locale}
        dictionary={props.dictionary}
        title={props.dictionary.saved.favorites}
        empty={props.dictionary.saved.empty}
        items={favorites}
        onRemove={handleRemoveFavorite}
      />
      <SavedList
        locale={props.locale}
        dictionary={props.dictionary}
        title={props.dictionary.saved.recent}
        empty={props.dictionary.saved.emptyRecent}
        items={recent}
      />
    </main>
  );
};

export default SavedLibrary;
