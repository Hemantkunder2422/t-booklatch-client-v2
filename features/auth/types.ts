export type LoginInput = { email: string; password: string };

export type TenantRoleSummary = { id: string; name: string };

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  tenantRole: TenantRoleSummary | null;
  type: string;
  tenantId: string | null;
};

export type LoginResponse = { message: string; user: SessionUser };

export type CurrentUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  tenantRole: TenantRoleSummary | null;
  userType: string;
  tenant: { id: string; name: string } | null;
};
