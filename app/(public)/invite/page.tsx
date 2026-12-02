import { CloudOff, TimerOff } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { AuthCard } from "@/components/layout/auth-card";
import { BrandMark } from "@/components/layout/brand-mark";
import { AcceptInviteForm } from "@/features/auth/components/accept-invite-form";
import { InviteProblem } from "@/features/auth/components/invite-problem";
import { getInvitePreview } from "@/features/auth/invite-preview";

// The server emails links as `/invite?token=<inviteToken>` (see the Nest InvitesController)
const InvitePage = ({ searchParams }: PageProps<"/invite">) => {
  return (
    <AuthCard>
      <BrandMark className="md:hidden" />
      {/* Reading searchParams is request-time data, so it streams inside Suspense (Cache Components) */}
      <Suspense>
        <InviteContent searchParams={searchParams} />
      </Suspense>
    </AuthCard>
  );
};

async function InviteContent({
  searchParams,
}: {
  searchParams: PageProps<"/invite">["searchParams"];
}) {
  const { token } = await searchParams;
  if (typeof token !== "string" || !token) notFound();

  const result = await getInvitePreview(token);
  if (result.status === "not-found") notFound();
  if (result.status === "expired") {
    return (
      <InviteProblem
        icon={TimerOff}
        title="This invite has expired"
        text="Invites are valid for 48 hours. Ask the person who invited you to send a new one."
      />
    );
  }
  if (result.status === "error") {
    return (
      <InviteProblem
        icon={CloudOff}
        title="We couldn't load your invite"
        text="Something went wrong on our side. Refresh the page or try again in a few minutes."
      />
    );
  }

  // Formatted here (server) so the client renders the same text it was sent
  const expiresLabel = new Date(result.invite.expiresAt).toLocaleDateString(
    "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric",
    },
  );

  return (
    <AcceptInviteForm invite={result.invite} expiresLabel={expiresLabel} />
  );
}

export default InvitePage;
