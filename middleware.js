import { NextResponse } from "next/server";

const MAINTENANCE_MODE = true;
const ALLOWED_IPS = ["90.76.216.179", "127.0.0.1", "::1"];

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
  const response = NextResponse.rewrite(url);
  response.headers.set("x-maintenance", "true"); // on ajoute un header
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
