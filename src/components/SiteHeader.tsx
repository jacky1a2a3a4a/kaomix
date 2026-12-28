// Next.js
import Image from "next/image";
import Link from "next/link";

// Components
import LanguageSwitcher from "@/components/LanguageSwitcher";

// Utils & Configs
import { getLocalizedPath } from "@/i18n/config";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/types/kaomoji";

type SiteHeaderProps = {
  locale: Locale;
  dictionary: Dictionary;
};

// 全站頁首：導覽與語系切換
const SiteHeader = (props: SiteHeaderProps) => (
  <header className="border-b border-neutral-300 bg-white">
    <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:items-center sm:gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <Link
          href={getLocalizedPath(props.locale)}
          aria-label={props.dictionary.meta.siteName}
          className="inline-flex min-h-11 items-center"
        >
          <Image
            src="/brand/kaopop-lockup.svg"
            alt=""
            width={164}
            height={32}
            className="h-8 w-auto"
            loading="eager"
            unoptimized
          />
        </Link>
        <nav className="flex items-center gap-3 text-sm">
          <Link
            href={getLocalizedPath(props.locale, "/kaomoji")}
            className="underline"
          >
            {props.dictionary.nav.directory}
          </Link>
          <Link
            href={getLocalizedPath(props.locale, "/about")}
            className="underline"
          >
            {props.dictionary.nav.about}
          </Link>
        </nav>
      </div>
      <LanguageSwitcher locale={props.locale} dictionary={props.dictionary} />
    </div>
  </header>
);

export default SiteHeader;
