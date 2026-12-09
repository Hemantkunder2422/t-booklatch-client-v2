import { queryOptions } from "@tanstack/react-query";
import { authApi } from "./auth.api";

export const authKeys = {
  all: ["auth"] as const,
  me: () => [...authKeys.all, "me"] as const,
  access: () => [...authKeys.all, "access"] as const,
};

export const meQuery = () =>
  queryOptions({
    queryKey: authKeys.me(),
    queryFn: authApi.me,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

export const accessQuery = () =>
  queryOptions({
    queryKey: authKeys.access(),
    queryFn: authApi.access,
    // short so a role change shows up when the user comes back to the tab
    // (TanStack refetches stale queries on window focus)
    staleTime: 30 * 1000,
  });
