import { AUTH_COOKIES, backendUrl } from "@/lib/server/backend";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (req: NextRequest) => {
  await fetch(backendUrl("auth/signout"), {
    method: "POST",
    headers: { cookies: req.headers.get("cookie") ?? "" },
  }).catch(() => {});

  const res = NextResponse.redirect(new URL("/login", req.url));
  for (const name of AUTH_COOKIES) res.cookies.delete(name);
  return res;
};
