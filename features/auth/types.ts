export type LoginInput = { email: string; password: string };

export type TenantRoleSummary = { id: string; name: string };

// The profile comes from /auth/me, not from sign-in.
export type LoginResponse = { message: string };

export type CurrentUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  tenantRole: TenantRoleSummary | null;
  userType: string;
  tenant: { id: string; name: string | null; type: string } | null;
};
