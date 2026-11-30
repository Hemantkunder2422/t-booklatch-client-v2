import Link from "next/link"
import { ChevronDown, ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const LoginPage = () => {
  return (
    // Layer 1: space around the whole page
    <div className="min-h-dvh bg-blue-50 p-4">
      {/* Image container: rounded frame; the hero image sits behind both columns */}
      <div className="relative grid min-h-[calc(100dvh-2rem)] overflow-hidden rounded-4xl bg-linear-to-br from-sky-200 via-blue-400 to-blue-900 lg:grid-cols-[1fr_520px]">
        {/* TODO: replace gradient with <Image src="/login-hero.jpg" alt="" fill priority className="object-cover" /> */}

        {/* Hero column (hidden on mobile) */}
        <section className="relative hidden flex-col p-20 text-white lg:flex">
          <p className="text-lg font-semibold tracking-wide">LUMORA PARTNER</p>
          <div className="mt-auto mb-auto pt-40">
            <h2 className="text-5xl leading-tight font-bold">
              Building Beauty,
              <br />
              One Partnership at a Time
            </h2>
            <p className="mt-6 max-w-lg text-lg text-white/90">
              Join LUMORA and unlock new markets and growth opportunities. We
              stand behind every partner&apos;s success, together.
            </p>
          </div>
          <p className="text-xs text-white/70">
            © 2026 LUMORA. All Rights Reserved.
          </p>
        </section>

        {/* Layer 2: the card, inset from the frame so the image shows around it */}
        <section className="relative m-3 flex flex-col rounded-4xl bg-white px-6 py-8 sm:px-16 sm:py-12">
          {/* Top row: language switcher */}
          <button
            type="button"
            className="flex items-center gap-1 self-end text-sm"
          >
            English <ChevronDown className="size-4" />
          </button>

          {/* Layer 3: form, narrower than the card and vertically centered */}
          <div className="flex flex-1 items-center py-10">
            <div className="mx-auto w-full max-w-sm">
              <div className="mb-10">
                <h1 className="text-3xl font-semibold">Login</h1>
                <p className="mt-3 text-muted-foreground">
                  Welcome to the LUMORA Partners.
                </p>
              </div>

              <form className="flex flex-col">
                <div className="flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="partnerId">Partner ID</Label>
                    <Input
                      id="partnerId"
                      name="partnerId"
                      placeholder="Enter your partner ID"
                      autoComplete="username"
                      className="h-11 px-3"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      className="h-11 px-3"
                    />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-sm">
                  <Label className="font-normal text-muted-foreground">
                    <Checkbox name="saveId" />
                    Save ID
                  </Label>
                  <Link
                    href="/forgot-password"
                    className="text-muted-foreground underline underline-offset-2"
                  >
                    Forgot ID/Password
                  </Link>
                </div>

                <Button
                  type="submit"
                  className="mt-8 h-12 w-full bg-blue-700 text-base text-white hover:bg-blue-800"
                >
                  Log In
                </Button>

                <p className="mt-5 text-center text-sm text-muted-foreground">
                  Not a partner yet?{" "}
                  <Link
                    href="/register"
                    className="font-medium text-foreground underline underline-offset-2"
                  >
                    Sign up here
                  </Link>
                </p>
              </form>

              <hr className="my-10" />

              {/* Promo banner */}
              <div className="rounded-xl bg-neutral-900 p-6 text-white">
                <p className="font-semibold">Looking to launch a new product?</p>
                <p className="mt-1 text-sm text-white/80">
                  Submit your proposal directly through this platform.
                </p>
                <Link
                  href="/register"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold"
                >
                  Get started <ChevronRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom row: legal links */}
          <nav className="flex items-center gap-3 self-end text-xs text-muted-foreground">
            <Link href="/terms">Terms of Service</Link>
            <span className="h-3 w-px bg-border" />
            <Link href="/privacy" className="font-medium text-foreground">
              Privacy Policy
            </Link>
          </nav>
        </section>
      </div>
    </div>
  )
}

export default LoginPage
