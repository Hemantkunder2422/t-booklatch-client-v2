import type { NextRequest } from "next/server";
import { AUTH_COOKIES, backendUrl } from "@/lib/server/backend";

async function forward(
  request: NextRequest,
  ctx: RouteContext<"/api/[...path]">,
) {
  const { path } = await ctx.params;
  console.log(path);
  if (path.some((s) => s === "." || s === "..")) {
    return Response.json(
      { statusCode: 400, message: "Bad request" },
      { status: 400 },
    );
  }
  // The browser calls /api/<path>; only this relay calls /api/v1/<path>. Seeing "v1" here means
  // API_URL points at this Next server itself, which would forward to itself forever.
  if (path[0] === "v1") {
    return Response.json(
      { statusCode: 508, message: "API_URL points at the Next.js server, not Nest" },
      { status: 508 },
    );
  }

  // Send Nest only what it needs, never the browser's full header set
  const headers = new Headers({ accept: "application/json" });
  const contentType = request.headers.get("content-type");
  if (contentType) headers.set("content-type", contentType); // keeps the multipart boundary for uploads

  const cookie = AUTH_COOKIES.flatMap((name) => {
    const c = request.cookies.get(name);
    return c ? [`${c.name}=${c.value}`] : [];
  }).join("; ");
  if (cookie) headers.set("cookie", cookie);

  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) headers.set("x-forwarded-for", forwardedFor);

  let upstream: Response;
  try {
    upstream = await fetch(
      backendUrl(
        path.map(encodeURIComponent).join("/"),
        request.nextUrl.search,
      ),
      {
        method: request.method,
        headers,
        body: ["GET", "HEAD"].includes(request.method)
          ? undefined
          : await request.arrayBuffer(),
        redirect: "error",
      },
    );
  } catch {
    return Response.json(
      { statusCode: 502, message: "Service unavailable. Please try again." },
      { status: 502 },
    );
  }

  // Pass back the status, content type and auth cookies only
  const resHeaders = new Headers();
  const resType = upstream.headers.get("content-type");
  if (resType) resHeaders.set("content-type", resType);
  for (const c of upstream.headers.getSetCookie())
    resHeaders.append("set-cookie", c);

  return new Response(upstream.body, {
    status: upstream.status,
    headers: resHeaders,
  });
}

export {
  forward as GET,
  forward as POST,
  forward as PUT,
  forward as PATCH,
  forward as DELETE,
};
