// Next.js
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Utils & Configs
import { DEFAULT_LOCALE, isLocale } from "@/i18n/config";

// 沒有語系前綴的路徑一律導向預設語系
export const proxy = (request: NextRequest) => {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split("/")[1] ?? "";

  if (isLocale(firstSegment)) {
    return NextResponse.next();
  }

  const localePath = pathname === "/" ? `/${DEFAULT_LOCALE}` : `/${DEFAULT_LOCALE}${pathname}`;
  request.nextUrl.pathname = localePath;
  return NextResponse.redirect(request.nextUrl);
};

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\..*).*)"],
};
