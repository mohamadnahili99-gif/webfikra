import { NextRequest, NextResponse } from "next/server";
import { updateSession } from "./lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  const response = await updateSession(request);
  const hostname = request.headers
    .get("host")
    ?.split(":")[0]
    ?.toLowerCase();

  if (hostname === "aziz.webfikra.com" && request.nextUrl.pathname === "/") {
    const rewriteResponse = NextResponse.rewrite(
      new URL("/aziz", request.url),
      { request },
    );

    response.cookies.getAll().forEach((cookie) => {
      rewriteResponse.cookies.set(cookie);
    });

    for (const header of ["cache-control", "expires", "pragma"]) {
      const value = response.headers.get(header);
      if (value) rewriteResponse.headers.set(header, value);
    }

    return rewriteResponse;
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
