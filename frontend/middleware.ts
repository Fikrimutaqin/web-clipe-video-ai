import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const isAuthPage = req.nextUrl.pathname.startsWith("/login");

    // Redirect logged-in users away from login
    if (isAuthPage && !!token) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const isAuthPage = req.nextUrl.pathname.startsWith("/login");
        const isPublicPage = req.nextUrl.pathname === "/"; 
        
        // Always authorized for public or auth pages
        if (isAuthPage || isPublicPage) return true;
        
        // Check for token for all other protected dashboard routes
        return !!token;
      },
    },
    secret: process.env.NEXTAUTH_SECRET || "clipai_neural_secret_2026",
  }
);

export const config = {
  matcher: [
    "/dashboard",
    "/dashboard/:path*",
    "/editor",
    "/editor/:path*",
    "/publish",
    "/publish/:path*",
    "/storage",
    "/storage/:path*",
    "/settings",
    "/settings/:path*",
    "/clip-ai",
    "/clip-ai/:path*",
    "/templates",
    "/templates/:path*",
    "/billing",
    "/billing/:path*",
    "/login",
  ],
};
