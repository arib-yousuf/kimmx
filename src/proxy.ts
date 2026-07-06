import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { ROUTES } from "./config/routes";

export function proxy(req: NextRequest) {
  const pathname = req.nextUrl.pathname;
  const isAppRoute = Object.values(ROUTES).some((route) => pathname === route);

  if (!isAppRoute) {
    return NextResponse.next();
  }

  const session = req.cookies.get("session");

  if (!session) {
    return NextResponse.redirect(new URL("/api/auth/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/:path*"],
};
