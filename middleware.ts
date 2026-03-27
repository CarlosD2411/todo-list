import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { defaultLocale, isLocale, locales } from "@/lib/i18n-config";

const LOCALE_RE = new RegExp(`^\\/(${locales.join("|")})(?=\\/|$)`);

function localeFromPath(pathname: string): string | null {
  const m = pathname.match(LOCALE_RE);
  return m?.[1] ?? null;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon.ico") ||
    /\.[a-zA-Z0-9]+$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  const segment = localeFromPath(pathname);
  if (segment && isLocale(segment)) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-next-locale", segment);
    return NextResponse.next({
      request: { headers: requestHeaders },
    });
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
