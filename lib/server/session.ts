import { CurrentUser } from "@/features/auth/types";
import { cookies } from "next/headers";
import { cache } from "react";
import { AUTH_COOKIES, backendUrl } from "./backend";

export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const store = await cookies();
  const cookie = AUTH_COOKIES.filter((name) => store.has(name))
    .map((name) => `${name}=${store.get(name)!.value}`)
    .join(";");
  if (!cookie) return null;

  const res = await fetch(backendUrl("auth/me"), {
    method: "POST",
    headers: { cookie },
  });
  if (res.status === 401) return null;
  if (!res.ok) throw new Error(`auth/me failed with ${res.status}`);
  return res.json();
});
