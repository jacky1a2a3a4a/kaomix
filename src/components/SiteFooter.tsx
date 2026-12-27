// Next.js
import Link from "next/link";

// Utils & Configs
import { getLocalizedPath } from "@/i18n/config";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/types/kaomoji";

type SiteFooterProps = {
  locale: Locale;
  dictionary: Dictionary;
};

// 全站頁尾
const SiteFooter = (props: SiteFooterProps) => (
  <footer className="mt-auto border-t border-neutral-300 bg-white">
    <div className="mx-auto flex max-w-5xl flex-col items-end gap-2 px-4 py-4 text-right text-sm text-neutral-700">
      <p>{props.dictionary.footer.tagline}</p>
      <Link href={`${getLocalizedPath(props.locale, "/about")}#privacy`} className="underline">
        {props.dictionary.about.privacyTitle}
      </Link>
    </div>
  </footer>
);

export default SiteFooter;
