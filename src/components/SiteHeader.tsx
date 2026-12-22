// Next.js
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
    <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center justify-between gap-4">
        <Link
          href={getLocalizedPath(props.locale)}
          className="text-lg font-semibold text-neutral-900"
        >
          {props.dictionary.meta.siteName}
        </Link>
        <nav className="flex items-center gap-3 text-sm">
          <Link href={getLocalizedPath(props.locale)} className="underline">
            {props.dictionary.nav.home}
          </Link>
          <Link
            href={getLocalizedPath(props.locale, "/saved")}
            className="underline"
          >
            {props.dictionary.nav.saved}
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
