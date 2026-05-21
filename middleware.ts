import { NextResponse, type NextRequest } from "next/server";

const PUBLIC_ROUTES = [
  "/",
  "/splash",
  "/about",
  "/features",
  "/pricing",
  "/faq",
  "/contact",
  "/support",
  "/status",
  "/press",
  "/knowledge",
  "/terms",
  "/privacy",
  "/cookies",
  "/delete-account",
];

const PUBLIC_PREFIXES = [
  "/sign-in",
  "/sign-up",
  "/api/webhooks",
  "/api/health",
  "/api/public",
  "/_next",
  "/brand",
  "/icons",
];

function isPublic(pathname: string) {
  if (PUBLIC_ROUTES.includes(pathname)) return true;
  if (pathname === "/manifest.webmanifest" || pathname === "/favicon.ico" || pathname === "/sw.js")
    return true;
  return PUBLIC_PREFIXES.some((p) => pathname.startsWith(p));
}

const isClerkConfigured = Boolean(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY,
);

async function clerkGuard(req: NextRequest) {
  const { clerkMiddleware } = await import("@clerk/nextjs/server");
  // delegate to clerk's middleware; we set auth only for non-public paths
  return clerkMiddleware(async (auth, request) => {
    if (isPublic(request.nextUrl.pathname)) return NextResponse.next();

    const { userId, sessionClaims } = await auth();
    if (!userId) {
      const url = new URL("/sign-in", request.url);
      url.searchParams.set("redirect_url", request.nextUrl.pathname);
      return NextResponse.redirect(url);
    }

    if (request.nextUrl.pathname.startsWith("/admin")) {
      const role = (sessionClaims?.metadata as { role?: string } | undefined)?.role;
      if (role !== "admin" && role !== "super_admin") {
        return NextResponse.redirect(new URL("/dashboard", request.url));
      }
    }

    return NextResponse.next();
  })(req, {} as never);
}

export default async function middleware(req: NextRequest) {
  if (!isClerkConfigured) return NextResponse.next();
  return clerkGuard(req);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|woff2?)$).*)",
    "/(api|trpc)(.*)",
  ],
};
