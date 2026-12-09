import { type NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const handleI18nRouting = createMiddleware(routing);

// Rate Limiter configuration (Simple implementation)
// Track requests per IP address
const rateLimit = new Map<string, { count: number; lastReset: number }>();
const LIMIT = 5; // Max 5 requests
const WINDOW_MS = 60 * 1000; // per 1 minute

export function proxy(request: NextRequest) {
  // 1. Apply rate limiting only to API routes or Server Actions
  if (
    request.nextUrl.pathname.startsWith("/api/") ||
    (request.method === "POST" && request.headers.has("next-action"))
  ) {
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0] : "127.0.0.1";
    const now = Date.now();
    const userLimit = rateLimit.get(ip) || { count: 0, lastReset: now };

    if (now - userLimit.lastReset > WINDOW_MS) {
      userLimit.count = 1;
      userLimit.lastReset = now;
    } else {
      userLimit.count++;
    }

    rateLimit.set(ip, userLimit);

    if (userLimit.count > LIMIT) {
      return new NextResponse("Too Many Requests", { status: 429 });
    }

    return NextResponse.next();
  }

  // 2. Delegate locale routing to next-intl
  return handleI18nRouting(request);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp|ico|pdf|webmanifest)$).*)",
  ],
};
