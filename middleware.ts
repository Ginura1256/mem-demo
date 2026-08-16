import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";

/**
 * Next.js Middleware enforcing Role-Based Access Control (RBAC) security guards.
 * /organizer/* routes require authenticated session token.
 */
export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  // Protect /organizer routes
  if (pathname.startsWith("/organizer")) {
    const token = await getToken({
      req,
      secret: process.env.NEXTAUTH_SECRET || "super-secret-key-change-in-production",
    });

    // If valid token exists, grant access to organizer routes
    if (token) {
      return NextResponse.next();
    }

    // Unauthenticated user -> redirect to login with return callbackUrl
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/organizer/:path*"],
};
