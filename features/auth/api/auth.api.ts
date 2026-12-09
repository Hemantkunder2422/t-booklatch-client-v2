import { http } from "@/lib/http";
import { CurrentUser, LoginInput, LoginResponse, MyAccess } from "../types";

export const authApi = {
  signIn: (body: LoginInput) => http.post<LoginResponse>("/auth/signin", body),
  signOut: () => http.post<{ message: string }>("/auth/signout"),
  me: () => http.post<CurrentUser>("/auth/me"),
  access: () => http.get<MyAccess>("/roles/me"),
};
