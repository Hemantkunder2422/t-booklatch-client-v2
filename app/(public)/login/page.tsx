import { ArrowRight, Mail, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { AuthCard } from "@/components/layout/auth-card";
import { BrandMark } from "@/components/layout/brand-mark";
import { Button, buttonVariants } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Dither } from "@/components/ui/dither";
import { GoogleIcon } from "@/features/auth/components/google-icon";
import { PasswordInput } from "@/features/auth/components/password-input";
import { cn } from "@/lib/utils";

const legalLink = cn(
  buttonVariants({ variant: "ghost", size: "sm" }),
  "text-muted-foreground",
);

const LoginPage = () => {
  return (
    // No scrolling anywhere: content is sized to fit (tighter `short:` spacing on laptop heights)
    <AuthCard>
      {/* The brand panel is hidden on mobile, so show the logo here instead */}
      <BrandMark className="md:hidden" />

      <header className="space-y-3 short:space-y-0">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-caption text-secondary-foreground short:hidden">
          <ShieldCheck className="size-3.5" aria-hidden="true" />
          Partner workspace
        </span>
        <div className="space-y-1.5">
          <h1 className="text-h1 text-foreground">Welcome back</h1>
          <p className="text-body text-muted-foreground">
            Sign in to manage your venues, bookings and revenue.
          </p>
        </div>
      </header>

      {/* TODO(auth): start the Google sign-in flow (needs a server endpoint) */}
      <Button type="button" variant="outline" size="lg" className="h-10 w-full">
        <GoogleIcon className="size-4" />
        Continue with Google
      </Button>

      {/* TODO(auth): submit through authApi.signIn. Until then, method="post"
            keeps the password out of the URL if the form is submitted. */}
      <form method="post" className="flex flex-col gap-5 short:gap-4">
        <FieldGroup className="gap-4">
          {/* The label sits on a card, so give it the card color instead of the page color */}
          <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
            or sign in with email
          </FieldSeparator>

          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <InputGroup className="h-10 rounded-md">
              <InputGroupAddon>
                <Mail aria-hidden="true" />
              </InputGroupAddon>
              <InputGroupInput
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                required
              />
            </InputGroup>
          </Field>

          <Field>
            <div className="flex items-center justify-between">
              <FieldLabel htmlFor="password">Password</FieldLabel>
              {/* TODO: point to the forgot-password page once it exists */}
              <Link
                href="#"
                className="text-label text-foreground underline-offset-4 hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <PasswordInput
              id="password"
              name="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              required
            />
          </Field>

          <Field orientation="horizontal">
            <Checkbox id="remember" name="remember" />
            <FieldLabel htmlFor="remember">Keep me signed in</FieldLabel>
          </Field>
        </FieldGroup>

        {/* High-emphasis "inverse" button: near-black in light mode, light in dark mode */}
        <Button
          type="submit"
          size="lg"
          className="h-10 w-full bg-foreground text-background hover:bg-foreground/85"
        >
          Sign in
        </Button>
      </form>

      {/* Invite card with a dithered glow; text-info sets the dot color.
          Dither fills the section (its positioned parent), is aria-hidden,
          and holds a still frame when the user prefers reduced motion. */}
      <section className="relative shrink-0 overflow-hidden rounded-2xl bg-navy p-5 text-navy-foreground short:p-4">
        <Dither
          pattern="horizon"
          dotSize={2}
          intensity={0.6}
          speed={0.6}
          className="text-info"
        />
        <div className="relative z-10 space-y-1">
          <h2 className="text-h3">Not a partner yet?</h2>
          <p className="text-body text-navy-muted-foreground short:hidden">
            Request an invite to manage your venues on Booklatch.
          </p>
        </div>
        <Link
          href="/register"
          className="relative z-10 mt-3 inline-flex items-center gap-1 text-label text-info underline-offset-4 hover:underline short:mt-2"
        >
          Get started
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </section>

      {/* TODO: create the /privacy and /terms pages */}
      <nav aria-label="Legal" className="flex justify-center gap-1">
        <Link href="/privacy" className={legalLink}>
          Privacy Policy
        </Link>
        <Link href="/terms" className={legalLink}>
          Terms of Use
        </Link>
      </nav>
    </AuthCard>
  );
};

export default LoginPage;
