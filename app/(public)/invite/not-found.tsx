import { Link2Off } from "lucide-react";

import { AuthCard } from "@/components/layout/auth-card";
import { BrandMark } from "@/components/layout/brand-mark";
import { InviteProblem } from "@/features/auth/components/invite-problem";

/** Shown when the invite page calls notFound() (no token, unknown token, or already used). */
export default function InviteNotFound() {
  return (
    <AuthCard>
      <BrandMark className="md:hidden" />
      <InviteProblem
        icon={Link2Off}
        eyebrow="Error 404"
        title="Invite not found"
        text="This invite link isn't valid or has already been used. Open the link from your invite email again, or ask the person who invited you to send a new one."
      />
    </AuthCard>
  );
}
