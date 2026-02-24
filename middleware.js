import { NextResponse } from "next/server";

const MAINTENANCE_MODE = true;
const ALLOWED_IPS = ["192.168.1.47:3000", "192.168.1.47", "127.0.0.1", "::1"];

export function middleware(request) {
  if (!MAINTENANCE_MODE) return NextResponse.next();

  const ip =
    request.headers.get("x-forwarded-for") ??
    request.headers.get("x-real-ip") ??
    "127.0.0.1";

  const isAllowed = ALLOWED_IPS.some((allowed) => ip.includes(allowed));

  if (isAllowed) return NextResponse.next();

  const url = request.nextUrl.clone();
  if (url.pathname === "/maintenance") return NextResponse.next();

  url.pathname = "/maintenance";
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
