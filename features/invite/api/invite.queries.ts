import { authKeys } from "@/features/auth/api/auth.queries";
import { queryOptions } from "@tanstack/react-query";
import { inviteApi } from "./invite.api";

export const inviteKeys = {
  all: ["invite"] as const,
  info: () => [...inviteKeys.all, "info"] as const,
  accept: () => [...inviteKeys.all, "accept"] as const,
};

export const InviteInfoQuery = () => {
  queryOptions({
    queryKey: inviteKeys.info(),
    queryFn: inviteApi.inviteInfo,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
};
