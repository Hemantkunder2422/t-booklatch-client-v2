import { http } from "@/lib/http";
import { InviteAccept, InviteInfo } from "../types";

export const inviteApi = {
  inviteInfo: (token: string) =>
    http.get<InviteInfo>(`/invite/?token=${token}`),
  acceptInvite: (body: InviteAccept) => http.post(`/invite/accept`, body),
};
