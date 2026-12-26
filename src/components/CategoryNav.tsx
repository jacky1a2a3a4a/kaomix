// Next.js
import Link from "next/link";

// Utils & Configs
import { getLocalizedPath, KAOMOJI_CATEGORIES } from "@/i18n/config";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale, PresetCategory } from "@/types/kaomoji";

export type CategoryNavCurrent = PresetCategory | "all";

type CategoryNavProps = {
  locale: Locale;
  dictionary: Dictionary;
  current?: CategoryNavCurrent;
  mode?: "link" | "filter";
  onSelect?: (category: CategoryNavCurrent) => void;
};

const getTagClassName = (active: boolean, mode: "link" | "filter") =>
  `inline-flex min-h-11 items-center border px-3 ${
    active
      ? "border-neutral-900 bg-neutral-900 text-white"
      : mode === "link"
        ? "border-neutral-300 underline"
        : "border-neutral-300"
  }`;

// 分類入口：長尾頁用連結，首頁用頁內篩選
const CategoryNav = (props: CategoryNavProps) => {
  const mode = props.mode ?? "link";
  const items: CategoryNavCurrent[] = ["all", ...KAOMOJI_CATEGORIES];

  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((category) => {
        const active = props.current === category;
        const label =
          category === "all"
            ? props.dictionary.categories.all
            : props.dictionary.categories[category];
        const className = getTagClassName(active, mode);

        return (
          <li key={category}>
            {mode === "filter" ? (
              <button
                type="button"
                onClick={() => props.onSelect?.(category)}
                className={className}
              >
                {label}
              </button>
            ) : (
              <Link
                href={getLocalizedPath(
                  props.locale,
                  category === "all" ? "/kaomoji" : `/kaomoji/${category}`,
                )}
                scroll={false}
                className={className}
              >
                {label}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
};

export default CategoryNav;
