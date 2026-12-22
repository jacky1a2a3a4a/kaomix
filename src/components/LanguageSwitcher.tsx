"use client";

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
  const pathWithoutLocale = pathname.replace(`/${props.locale}`, "") || "";

  return (
    <nav aria-label={props.dictionary.nav.language} className="flex flex-wrap gap-2 text-sm">
      {LOCALES.map((locale) => (
        <Link
          key={locale}
          href={getLocalizedPath(locale, pathWithoutLocale)}
          className={`border px-2 py-1 ${
            locale === props.locale
              ? "border-neutral-900 bg-neutral-900 text-white"
              : "border-neutral-300 bg-white text-neutral-800"
          }`}
        >
          {props.dictionary.languages[locale]}
        </Link>
      ))}
    </nav>
  );
};

export default LanguageSwitcher;
