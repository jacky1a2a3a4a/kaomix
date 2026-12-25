"use client";

// React
import { useEffect, useId, useRef, useState } from "react";

// Next.js
import Link from "next/link";
import { usePathname } from "next/navigation";

// Utils & Configs
import { getLocalizedPath, LOCALES } from "@/i18n/config";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/types/kaomoji";

type LanguageSwitcherProps = {
  locale: Locale;
  dictionary: Dictionary;
};

// 切換語系時保留目前路徑
const LanguageSwitcher = (props: LanguageSwitcherProps) => {
  const pathname = usePathname();
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const pathWithoutLocale = pathname.replace(`/${props.locale}`, "") || "";

  // 開關語系下拉選單
  const handleToggle = () => {
    setOpen((current) => !current);
  };

  // 選完語系後收合選單
  const handleSelect = () => {
    setOpen(false);
  };

  // 點外側或按 Esc 時關閉選單
  useEffect(() => {
    if (!open) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="flex w-full justify-end text-sm sm:inline-flex sm:w-auto"
    >
      <div className="relative inline-flex">
        <button
          type="button"
          aria-label={props.dictionary.nav.language}
          aria-expanded={open}
          aria-controls={menuId}
          aria-haspopup="listbox"
          onClick={handleToggle}
          className="inline-grid min-h-11 place-items-center border border-neutral-900 bg-neutral-900 px-3 text-white"
        >
          {LOCALES.map((locale) => (
            <span
              key={locale}
              aria-hidden={locale !== props.locale}
              className={`col-start-1 row-start-1 whitespace-nowrap ${
                locale === props.locale ? "" : "invisible"
              }`}
            >
              {props.dictionary.languages[locale]}
            </span>
          ))}
        </button>
        {open ? (
          <ul
            id={menuId}
            role="listbox"
            aria-label={props.dictionary.nav.language}
            className="absolute right-0 top-full z-20 mt-2 w-full border border-neutral-300 bg-white"
          >
            {LOCALES.map((locale) => (
              <li key={locale} role="option" aria-selected={locale === props.locale}>
                <Link
                  href={getLocalizedPath(locale, pathWithoutLocale)}
                  onClick={handleSelect}
                  className={`flex min-h-11 items-center px-3 whitespace-nowrap ${
                    locale === props.locale
                      ? "bg-neutral-900 text-white"
                      : "bg-white text-neutral-800"
                  }`}
                >
                  {props.dictionary.languages[locale]}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
};

export default LanguageSwitcher;
