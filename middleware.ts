import { NextResponse, type NextRequest } from "next/server";

// English pages have no prefix in the address. Inside the app they live
// under /en, so this sends "/work" to "/en/work" without changing the address.
// Finnish (/fi) and Turkish (/tr) pass through.
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];

  if (first === "fi" || first === "tr") return NextResponse.next();

  const url = request.nextUrl.clone();

  if (first === "en") {
    url.pathname = pathname.replace(/^\/en/, "") || "/";
    return NextResponse.redirect(url, 308);
  }

  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next.js files, the share picture and anything with a file ending.
  matcher: ["/((?!_next|opengraph-image|.*\\..*).*)"],
};
