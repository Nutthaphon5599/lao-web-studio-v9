import { NextResponse } from 'next/server';

export function middleware(request) {
  // V9 middleware intentionally performs no network calls and no redirects.
  // It is isolated to admin routes so public pages can never enter a loop.
  return NextResponse.next();
}

export const config = {
  matcher: ['/lo/admin/:path*', '/th/admin/:path*', '/en/admin/:path*']
};
