// Next.js
import Link from "next/link";

// Utils & Configs
import {
  getLocalizedPath,
  KAOMOJI_CATEGORY_GROUPS,
} from "@/i18n/config";
import { trackEvent } from "@/lib/analytics";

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

// 分類標籤對齊實驗室零件分頁：12 字級、較窄內距
const getTagClassName = (active: boolean, mode: "link" | "filter") =>
  `inline-flex min-h-11 min-w-11 items-center justify-center whitespace-nowrap border px-2 text-xs ${
    active
      ? "border-neutral-900 bg-neutral-900 text-white"
      : mode === "link"
        ? "border-neutral-300 underline"
        : "border-neutral-300"
  }`;

// 單一分類入口：長尾頁用連結，首頁用頁內篩選
const CategoryNavItem = (props: {
  locale: Locale;
  dictionary: Dictionary;
  category: CategoryNavCurrent;
  current?: CategoryNavCurrent;
  mode: "link" | "filter";
  onSelect?: (category: CategoryNavCurrent) => void;
}) => {
  const active = props.current === props.category;
  const label =
    props.category === "all"
      ? props.dictionary.categories.all
      : props.dictionary.categories[props.category];
  const className = getTagClassName(active, props.mode);

  // 切到其他分類時記錄；頁內篩選在首頁，連結在圖鑑頁
  const handleClick = () => {
    if (!active) {
      trackEvent("select_category", {
        origin: props.mode === "filter" ? "home_directory" : "directory",
        category: props.category,
      });
    }

    if (props.mode === "filter") {
      props.onSelect?.(props.category);
    }
  };

  if (props.mode === "filter") {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={className}
      >
        {label}
      </button>
    );
  }

  return (
    <Link
      href={getLocalizedPath(
        props.locale,
        props.category === "all" ? "/kaomoji" : `/kaomoji/${props.category}`,
      )}
      scroll={false}
      onClick={handleClick}
      className={className}
    >
      {label}
    </Link>
  );
};

// 分類入口：全部之後依情緒、角色、風格、用途分組
const CategoryNav = (props: CategoryNavProps) => {
  const mode = props.mode ?? "link";

  return (
    <div className="flex flex-col gap-2">
      <ul className="flex flex-wrap gap-1">
        <li>
          <CategoryNavItem
            locale={props.locale}
            dictionary={props.dictionary}
            category="all"
            current={props.current}
            mode={mode}
            onSelect={props.onSelect}
          />
        </li>
      </ul>
      {KAOMOJI_CATEGORY_GROUPS.map((group) => (
        <div key={group.id} className="flex flex-col gap-1">
          <p className="text-xs text-neutral-500">
            {props.dictionary.categoryGroups[group.id]}
          </p>
          <ul className="flex flex-wrap gap-1">
            {group.categories.map((category) => (
              <li key={category}>
                <CategoryNavItem
                  locale={props.locale}
                  dictionary={props.dictionary}
                  category={category}
                  current={props.current}
                  mode={mode}
                  onSelect={props.onSelect}
                />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default CategoryNav;
