import { NextResponse, type NextRequest } from "next/server";
import { ROOT_DOMAIN, clientSlugFromHost } from "./lib/client-domain";

export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") || "").toLowerCase().replace(/:\d+$/, "");
  if (host === ROOT_DOMAIN || host === "www." + ROOT_DOMAIN || !host.endsWith("." + ROOT_DOMAIN)) return NextResponse.next();
  const slug = clientSlugFromHost(host);
  const path = request.nextUrl.pathname;
  if (path.startsWith("/_next/") || path === "/favicon.ico") return NextResponse.next();
  if (!slug || path !== "/" || !["GET","HEAD"].includes(request.method)) {
    return new NextResponse("Not found", {status:404, headers:{"Cache-Control":"no-store","X-Robots-Tag":"noindex"}});
  }
  const url = request.nextUrl.clone();
  url.pathname = "/r/" + slug;
  return NextResponse.rewrite(url);
}
