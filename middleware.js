import { NextResponse } from "next/server";

// "/km/..." shows the same page as the address without "/km", and tells the
// server to render it in Khmer (read by lib/serverLanguage.js).
export function middleware(request) {
  const url = request.nextUrl.clone();
  url.pathname = url.pathname.replace(/^\/km/, "") || "/";
  const headers = new Headers(request.headers);
  headers.set("x-language", "km");
  return NextResponse.rewrite(url, { request: { headers } });
}

export const config = { matcher: ["/km", "/km/entries/:id"] };
