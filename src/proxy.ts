// Next.js
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Utils & Configs
import { getLocaleFromAcceptLanguage, isLocale } from "@/i18n/config";

// 沒有語系前綴的路徑依瀏覽器語系導向
export const proxy = (request: NextRequest) => {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split("/")[1] ?? "";

  if (isLocale(firstSegment)) {
    return NextResponse.next();
  }

  const locale = getLocaleFromAcceptLanguage(request.headers.get("accept-language"));
  const localePath = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
  request.nextUrl.pathname = localePath;

  const response = NextResponse.redirect(request.nextUrl);
  response.headers.set("Vary", "Accept-Language");
  return response;
};

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\..*).*)"],
};
