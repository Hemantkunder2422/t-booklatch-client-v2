"use client";

import {
  Building2,
  Check,
  CircleAlert,
  CircleCheck,
  Clock,
  Mail,
  Sparkles,
  User,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button, buttonVariants } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import type { InvitePreview } from "@/features/auth/invite-preview";
import { PasswordInput } from "@/features/auth/components/password-input";
import { cn } from "@/lib/utils";

// Mirrors the server's IsAppPassword rule (t-booklatch: is-app-password.decorator.ts).
// `hint` is the short wording used in "Add …" while the rule isn't met yet.
const PASSWORD_RULES = [
  { hint: "8+ characters", test: (p: string) => p.length >= 8 },
  { hint: "an uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
  { hint: "a lowercase letter", test: (p: string) => /[a-z]/.test(p) },
  { hint: "a number", test: (p: string) => /\d/.test(p) },
];

// Indexed by how many rules are met (0-4)
const STRENGTH = [
  { label: "", bar: "" },
  { label: "Weak", bar: "bg-destructive" },
  { label: "Fair", bar: "bg-warning" },
  { label: "Good", bar: "bg-info" },
  { label: "Strong", bar: "bg-success" },
];

const blackButton =
  "h-10 w-full bg-foreground text-background hover:bg-foreground/85";
const textLink =
  "text-label text-foreground underline-offset-4 hover:underline";

/** "Sarah Chen" -> "SC", "Aurora Events" -> "AE" */
function initials(text: string) {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]!.toUpperCase())
    .join("");
}

function InviteHeader({
  invite,
  expiresLabel,
}: {
  invite: InvitePreview;
  expiresLabel: string;
}) {
  const workspace = invite.workspaceName ?? "Booklatch";
  const title = invite.inviterName
    ? `${invite.inviterName} invited you to join ${workspace}`
    : `You're invited to set up ${workspace}`; // owner invites come from the platform team

  return (
    <>
      <header className="flex flex-col items-center gap-3 text-center short:gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-caption text-secondary-foreground short:hidden">
          <Sparkles className="size-3.5" aria-hidden="true" />
          Workspace invitation
        </span>

        {/* Inviter (or workspace) initials with a small workspace badge */}
        <div className="relative" aria-hidden="true">
          <span className="flex size-16 items-center justify-center rounded-2xl bg-primary text-h3 text-primary-foreground shadow-lg ring-4 ring-primary/15 short:size-12">
            {initials(invite.inviterName ?? workspace)}
          </span>
          <span className="absolute -right-1.5 -bottom-1.5 flex size-6 items-center justify-center rounded-full bg-card text-foreground shadow ring-2 ring-card">
            <Building2 className="size-3.5" />
          </span>
        </div>

        <h1 className="text-h2 text-foreground short:text-h3">{title}</h1>

        {invite.roleName && (
          <p className="flex items-center gap-2 text-body text-muted-foreground">
            You&apos;ll join as
            <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-0.5 text-label text-foreground">
              <span
                className="size-1.5 rounded-full bg-primary"
                aria-hidden="true"
              />
              {invite.roleName}
            </span>
          </p>
        )}
      </header>

      <div className="space-y-2">
        <div className="flex items-center gap-3 rounded-md border border-border bg-muted/50 px-3 py-2.5">
          <Mail
            className="size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          <span className="min-w-0 flex-1 truncate text-body text-foreground">
            {invite.email}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-caption text-success">
            <Check className="size-3" aria-hidden="true" />
            Invited
          </span>
        </div>
        <p className="flex items-center justify-center gap-1.5 text-caption text-muted-foreground short:hidden">
          <Clock className="size-3.5" aria-hidden="true" />
          Invitation expires {expiresLabel}
        </p>
      </div>
    </>
  );
}

export function AcceptInviteForm({
  invite,
  expiresLabel,
}: {
  invite: InvitePreview;
  expiresLabel: string;
}) {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [repassword, setRepassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const missing = PASSWORD_RULES.filter((rule) => !rule.test(password));
  const rulesMet = PASSWORD_RULES.length - missing.length;
  const strength = STRENGTH[rulesMet];
  const mismatch = repassword.length > 0 && repassword !== password;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (missing.length > 0) {
      return setError("Your password doesn't meet all the requirements yet.");
    }
    if (password !== repassword) return setError("The passwords don't match.");

    // UI-only for now: pretend to submit so the loading and success states can be designed.
    // TODO(backend): send { token, name, password, repassword } to POST /invite/accept (pass the token in as a prop).
    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitting(false);
    setDone(true);
  }

  if (done) {
    return (
      <div className="flex flex-col items-center gap-4 py-4 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-success/15 text-success ring-8 ring-success/5">
          <CircleCheck className="size-8" aria-hidden="true" />
        </span>
        <div className="space-y-1.5">
          <h1 className="text-h1 text-foreground">You&apos;re all set</h1>
          <p className="text-body text-muted-foreground">
            Your account is ready. Sign in as{" "}
            <span className="text-label text-foreground">{invite.email}</span>{" "}
            with your new password.
          </p>
        </div>
        <Link
          href="/login"
          className={cn(buttonVariants({ size: "lg" }), blackButton)}
        >
          Go to sign in
        </Link>
      </div>
    );
  }

  return (
    <>
      <InviteHeader invite={invite} expiresLabel={expiresLabel} />

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 short:gap-4"
        noValidate
      >
        {error && (
          <Alert variant="destructive">
            <CircleAlert aria-hidden="true" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <FieldGroup className="gap-4 short:gap-3">
          <Field>
            <FieldLabel htmlFor="name">Full name</FieldLabel>
            <InputGroup className="h-10 rounded-md">
              <InputGroupAddon>
                <User aria-hidden="true" />
              </InputGroupAddon>
              <InputGroupInput
                id="name"
                name="name"
                autoComplete="name"
                placeholder="Your name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </InputGroup>
          </Field>

          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <PasswordInput
              id="password"
              name="password"
              autoComplete="new-password"
              placeholder="Create a password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-describedby="password-hint"
            />
            {/* Strength bar + one-line hint listing what's still missing */}
            <div className="space-y-1">
              <div className="flex gap-1" aria-hidden="true">
                {PASSWORD_RULES.map((rule, i) => (
                  <span
                    key={rule.hint}
                    className={cn(
                      "h-1 flex-1 rounded-full transition-colors",
                      i < rulesMet ? strength.bar : "bg-muted",
                    )}
                  />
                ))}
              </div>
              <p
                id="password-hint"
                aria-live="polite"
                className={cn(
                  "text-caption",
                  missing.length ? "text-muted-foreground" : "text-success",
                )}
              >
                {missing.length
                  ? `Add ${missing.map((rule) => rule.hint).join(", ")}`
                  : `${strength.label} password`}
              </p>
            </div>
          </Field>

          <Field>
            <FieldLabel htmlFor="repassword">Confirm password</FieldLabel>
            <PasswordInput
              id="repassword"
              name="repassword"
              autoComplete="new-password"
              placeholder="Re-enter your password"
              required
              value={repassword}
              onChange={(e) => setRepassword(e.target.value)}
              aria-invalid={mismatch}
              aria-describedby={mismatch ? "repassword-error" : undefined}
            />
            {mismatch && (
              <p
                id="repassword-error"
                className="text-caption text-destructive"
              >
                The passwords don&apos;t match.
              </p>
            )}
          </Field>
        </FieldGroup>

        <Button
          type="submit"
          size="lg"
          className={blackButton}
          disabled={submitting || !name.trim()}
        >
          {submitting ? "Accepting invite…" : "Accept invite"}
        </Button>
      </form>

      {/* TODO: create the /terms and /privacy pages */}
      <p className="text-center text-caption text-muted-foreground">
        By accepting, you agree to Booklatch&apos;s{" "}
        <Link href="/terms" className={textLink}>
          Terms
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className={textLink}>
          Privacy Policy
        </Link>
        .
      </p>
    </>
  );
}
