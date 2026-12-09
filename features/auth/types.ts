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

export type FeatureCode =
  | "DASHBOARD"
  | "BOOKINGS"
  | "CALENDAR"
  | "SPACES"
  | "ENQUIRY"
  | "COMMUNICATION"
  | "VENUES"
  | "SUBSCRIPTION"
  | "PAYMENTS"
  | "CUSTOMERS"
  | "INVOICES"
  | "VENDORS"
  | "CONTRACTS"
  | "CRM"
  | "CHAT"
  | "STAFF"
  | "ROLES"
  | "MARKETING"
  | "ANALYTICS"
  | "BOOKING_AUTOMATION"
  | "SMART_CALENDAR"
  | "OCCUPANCY";

export type AccessLevel = "READ" | "WRITE";

export type MyAccess = {
  role: { id: string; name: string; isOwner: boolean } | null;
  permissions: Partial<Record<FeatureCode, AccessLevel>>;
};
