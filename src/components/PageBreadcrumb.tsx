// Next.js
import Link from "next/link";

// Utils & Configs
import { getLocalizedPath } from "@/i18n/config";

// Types
import type { Locale } from "@/types/kaomoji";

type BreadcrumbItem = {
  href?: string;
  label: string;
};

type PageBreadcrumbProps = {
  locale: Locale;
  label: string;
  homeLabel: string;
  current: string;
  parents?: BreadcrumbItem[];
};

// 長尾頁上方的位置導航
const PageBreadcrumb = (props: PageBreadcrumbProps) => (
  <nav aria-label={props.label} className="text-sm text-neutral-600">
    <ol className="flex flex-wrap items-center gap-2">
      <li>
        <Link href={getLocalizedPath(props.locale)} className="underline">
          {props.homeLabel}
        </Link>
      </li>
      {props.parents?.map((item) => (
        <li key={item.label} className="flex items-center gap-2">
          <span aria-hidden="true">/</span>
          {item.href ? (
            <Link href={item.href} className="underline">
              {item.label}
            </Link>
          ) : (
            <span>{item.label}</span>
          )}
        </li>
      ))}
      <li aria-hidden="true">/</li>
      <li aria-current="page" className="text-neutral-900">
        {props.current}
      </li>
    </ol>
  </nav>
);

export default PageBreadcrumb;
