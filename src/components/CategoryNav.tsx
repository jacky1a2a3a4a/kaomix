// Next.js
import Link from "next/link";

// Utils & Configs
import { getLocalizedPath, KAOMOJI_CATEGORIES } from "@/i18n/config";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale, PresetCategory } from "@/types/kaomoji";

type CategoryNavProps = {
  locale: Locale;
  dictionary: Dictionary;
  current?: PresetCategory;
};

// 分類入口：寬度依文字，並以 wrap 排列
const CategoryNav = (props: CategoryNavProps) => (
  <ul className="flex flex-wrap gap-2">
    {KAOMOJI_CATEGORIES.map((category) => (
      <li key={category}>
        <Link
          href={getLocalizedPath(props.locale, `/kaomoji/${category}`)}
          className={`inline-flex min-h-11 items-center border px-3 ${
            category === props.current
              ? "border-neutral-900 bg-neutral-900 text-white"
              : "border-neutral-300 underline"
          }`}
        >
          {props.dictionary.categories[category]}
        </Link>
      </li>
    ))}
  </ul>
);

export default CategoryNav;
