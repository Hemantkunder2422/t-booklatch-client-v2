import "server-only";
import { CurrentUser, MyAccess } from "@/features/auth/types";
import { cookies } from "next/headers";
import { cache } from "react";
import { AUTH_COOKIES, backendUrl } from "./backend";

export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const cookie = await authCookieHeader();
  if (!cookie) return null;

  const res = await fetch(backendUrl("auth/me"), {
    method: "POST",
    headers: { cookie },
  });
  if (res.status === 401) return null;
  if (!res.ok) throw new Error(`auth/me failed with ${res.status}`);
  return res.json();
});

const authCookieHeader = async () => {
  const store = await cookies();
  return AUTH_COOKIES.filter((n) => store.has(n))
    .map((n) => `${n}=${store.get(n)!.value}`)
    .join(";");
};

export const getMyAccess = cache(async (): Promise<MyAccess> => {
  const res = await fetch(backendUrl("roles/me"), {
    headers: { cookie: await authCookieHeader() },
  });

  if (!res.ok) throw new Error(`roles/me failed with ${res.status}`);
  return res.json();
});
