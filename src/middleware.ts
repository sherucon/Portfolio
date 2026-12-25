import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { DEPLOYMENT_HOST, SITE_URL } from "./app/site";

export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") ?? request.nextUrl.host)
    .split(":")[0]
    .toLowerCase();

  if (host === DEPLOYMENT_HOST) {
    const { pathname, search } = request.nextUrl;
    return NextResponse.redirect(
      new URL(`${pathname}${search}`, SITE_URL),
      308,
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
