// UI-only for now: returns sample data instead of calling the server.
// TODO(backend): look the invite up on Nest by token once the preview endpoint exists.

export type InvitePreview = {
  email: string;
  workspaceName: string | null;
  inviterName: string | null; // null for owner invites (sent by the platform team)
  roleName: string | null;
  expiresAt: string;
};

// One member per status so `if (status === …)` checks narrow the type
type InvitePreviewResult =
  | { status: "ok"; invite: InvitePreview }
  | { status: "not-found" }
  | { status: "expired" }
  | { status: "error" };

/**
 * Sample invite for designing the page. Preview the other screens with the token:
 * `?token=owner` (owner invite), `?token=expired`, `?token=used`, `?token=error`; any other token is a teammate invite.
 */
export async function getInvitePreview(
  token: string,
): Promise<InvitePreviewResult> {
  if (token === "used") return { status: "not-found" };
  if (token === "expired") return { status: "expired" };
  if (token === "error") return { status: "error" };

  // Fixed sample date: Cache Components doesn't allow Date.now() while rendering
  const expiresAt = "2026-12-05T10:00:00.000Z";
  if (token === "owner") {
    return {
      status: "ok",
      invite: {
        email: "owner@aurora-events.com",
        workspaceName: "Aurora Events",
        inviterName: null,
        roleName: "Owner",
        expiresAt,
      },
    };
  }
  return {
    status: "ok",
    invite: {
      email: "jordan.lee@aurora-events.com",
      workspaceName: "Aurora Events",
      inviterName: "Sarah Chen",
      roleName: "Manager",
      expiresAt,
    },
  };
}
