import { NextRequest, NextResponse } from "next/server";

const AUTH_PAGES = ["/login", "/register"];
const PUBLIC_PAGES = ["/invite", "/privacy", "/terms", "/logout"];

export default async function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  // refreshToken, NOT accessToken: the access cookie expires after 15 min.
  // but the user is still signed in while the refresh token lives (7 days)

  const signedIn = req.cookies.has("refreshToken");
  const isPublic = [...AUTH_PAGES, ...PUBLIC_PAGES].some((p) =>
    pathname.startsWith(p),
  );

  // Never refresh on public pages: a failed refresh redirects to /logout, and
  // refreshing there too would loop forever without clearing the cookies.
  if (signedIn && !isPublic && !req.cookies.has("accessToken")) {
    const refreshed = await fetch(
      `${process.env.API_URL}/api/v1/auth/refresh`,
      {
        method: "POST",
        headers: {
          cookie: `refreshToken=${req.cookies.get("refreshToken")!.value}`,
        },
      },
    ).catch(() => null);

    if (!refreshed?.ok)
      return NextResponse.redirect(new URL("/logout", req.url));

    const setCookies = refreshed.headers.getSetCookie();

    const fresh = Object.fromEntries(
      setCookies.map((c) => c.split(";")[0].split("=") as [string, string]),
    );

    const cookieHeader = Object.entries({
      ...Object.fromEntries(req.cookies.getAll().map((c) => [c.name, c.value])),
      ...fresh,
    })
      .map(([k, v]) => `${k}=${v}`)
      .join(";");

    const headers = new Headers(req.headers);
    headers.set("cookie", cookieHeader);

    const res = NextResponse.next({ request: { headers } });
    for (const c of setCookies) res.headers.append("set-cookie", c);
    return res;
  }

  if (signedIn && AUTH_PAGES.some((p) => pathname.startsWith(p))) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  if (!signedIn && !isPublic) {
    const login = new URL("/login", req.url);
    login.searchParams.set("next", pathname + search);
    return NextResponse.redirect(login);
  }
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|svg|jpg|webp)$).*)",
  ],
};
