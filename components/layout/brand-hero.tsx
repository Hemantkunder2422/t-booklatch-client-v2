"use client"

import { Sparkles } from "lucide-react"
import { MotionConfig } from "motion/react"

import { AnimatedShinyText } from "@/components/ui/animated-shiny-text"
import { LineShadowText } from "@/components/ui/line-shadow-text"
import { TextAnimate } from "@/components/ui/text-animate"
import { WordRotate } from "@/components/ui/word-rotate"

// "Venue operations, <outcome>." Keep each word short so the headline stays on two lines
const ROTATING_WORDS = ["simplified.", "automated.", "connected.", "in control."]

/** Headline block of the public brand panel. Not an <h1>: each page owns its own h1. */
export function BrandHero() {
  return (
    // Every animation below is skipped for users who turn off motion in their OS
    <MotionConfig reducedMotion="user">
      <div className="space-y-4 short:space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-navy-muted px-3 py-1 ring-1 ring-navy-foreground/15 short:hidden">
          <Sparkles className="size-3.5 text-info" aria-hidden="true" />
          <AnimatedShinyText className="text-caption text-navy-muted-foreground via-navy-foreground/90 motion-reduce:animate-none">
            Venue &amp; event management platform
          </AnimatedShinyText>
        </div>

        {/* Screen readers get the whole sentence once instead of every word change */}
        <p className="text-h1 lg:text-display">
          <span aria-hidden="true">
            {/* Like the Magic UI demo ("Ship *Fast*"): italic word with a white striped shadow.
                The offset is doubled (0.04em -> 0.08em) so it shows at this size;
                nowrap stops the offset shadow copy from wrapping onto the next line. */}
            Venue{" "}
            <LineShadowText
              shadowColor="var(--navy-foreground)"
              className="whitespace-nowrap italic after:top-[0.08em] after:left-[0.08em]"
            >
              operations,
            </LineShadowText>
            <WordRotate words={ROTATING_WORDS} duration={2600} className="text-info" />
          </span>
          <span className="sr-only">Venue operations, simplified and automated.</span>
        </p>

        <TextAnimate
          as="p"
          by="word"
          animation="blurInUp"
          delay={0.2}
          startOnView={false}
          once
          className="max-w-md text-lead text-navy-muted-foreground short:text-body"
        >
          Turn WhatsApp, SMS and email enquiries into confirmed bookings, then send quotes,
          contracts and invoices from one workspace.
        </TextAnimate>
      </div>
    </MotionConfig>
  )
}
