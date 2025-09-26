import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  async function middleware(req) {
    const token = req.nextauth.token;
    const isOnboarding = req.nextUrl.pathname.startsWith("/onboarding");
    const isDashboard = req.nextUrl.pathname.startsWith("/dashboard");

    if (!token?.email) return NextResponse.next();

    // ✅ استخدم القيم اللي جوه التوكن بدل DB
    if (!token.hasCompletedOnboarding && isDashboard) {
      return NextResponse.redirect(new URL("/onboarding", req.url));
    }

    if (token.hasCompletedOnboarding && isOnboarding) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: ["/dashboard/:path*", "/onboarding/:path*", "/request/:path*"],
};
