import { NextResponse, type NextRequest } from "next/server";
import { verifyAdminSession, COOKIE_NAME } from "@/lib/auth";

export async function middleware(request: NextRequest) {
  const isAdminRoute = request.nextUrl.pathname.startsWith("/admin");
  const isLogin = request.nextUrl.pathname === "/admin/login";

  if (!isAdminRoute) return NextResponse.next();

  const session = await verifyAdminSession(
    request.cookies.get(COOKIE_NAME)?.value
  );

  if (!isLogin && !session) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    return NextResponse.redirect(url);
  }

  if (isLogin && session) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
