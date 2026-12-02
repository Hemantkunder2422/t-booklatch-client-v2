"use client"

import {
  Bell,
  BookCheck,
  Building2,
  CalendarCheck,
  CalendarDays,
  Mail,
  MessageSquareText,
  Store,
} from "lucide-react"
import {
  createRef,
  useRef,
  useState,
  type ComponentType,
  type RefObject,
} from "react"

import { WhatsAppIcon } from "@/components/shared/whatsapp-icon"
import { AnimatedBeam } from "@/components/ui/animated-beam"

type Node = { icon: ComponentType<{ className?: string }>; label: string }

// Left: how guests reach you. Right: what Booklatch runs for you.
// Labels aren't shown; they're the hover tooltip and the React key.
const INPUTS: Node[] = [
  { icon: WhatsAppIcon, label: "WhatsApp" },
  { icon: MessageSquareText, label: "SMS" },
  { icon: Mail, label: "Email" },
  { icon: Bell, label: "Notifications" },
]
const OUTPUTS: Node[] = [
  { icon: CalendarDays, label: "Calendar" },
  { icon: BookCheck, label: "Bookings" },
  { icon: Building2, label: "Venues" },
  { icon: Store, label: "Vendors" },
]

// SVG gradient stops are attributes, not classes, so they take literal colors:
// dark-mode --info (#38BDF8) and --chart-2 (#7C93F7), both readable on navy.
const BEAM_FROM = "#38BDF8"
const BEAM_TO = "#7C93F7"

function FeatureNode({
  node,
  nodeRef,
}: {
  node: Node
  nodeRef: RefObject<HTMLDivElement | null>
}) {
  const Icon = node.icon
  return (
    <div
      ref={nodeRef}
      title={node.label}
      className="z-10 flex size-14 items-center justify-center rounded-full bg-navy-muted text-info shadow-lg ring-1 ring-navy-foreground/15"
    >
      <Icon className="size-6" />
    </div>
  )
}

/** "Everything flows through Booklatch": channels -> hub -> operations, with animated beams. */
export function FeatureBeams() {
  const containerRef = useRef<HTMLDivElement>(null)
  const hubRef = useRef<HTMLDivElement>(null)
  // One stable ref per node (useState initializer runs once)
  const [inputRefs] = useState(() => INPUTS.map(() => createRef<HTMLDivElement>()))
  const [outputRefs] = useState(() => OUTPUTS.map(() => createRef<HTMLDivElement>()))

  return (
    <div
      ref={containerRef}
      className="relative flex w-full max-w-lg items-center justify-between"
      role="img"
      aria-label="WhatsApp, SMS, email and notifications flow into Booklatch, which manages your calendar, bookings, venues and vendors."
    >
      <div className="flex flex-col gap-3">
        {INPUTS.map((node, i) => (
          <FeatureNode key={node.label} node={node} nodeRef={inputRefs[i]} />
        ))}
      </div>

      <div
        ref={hubRef}
        title="Booklatch"
        className="z-10 flex size-20 items-center justify-center rounded-3xl bg-primary text-primary-foreground shadow-xl ring-4 ring-primary/25"
      >
        <CalendarCheck className="size-10" aria-hidden="true" />
      </div>

      <div className="flex flex-col gap-3">
        {OUTPUTS.map((node, i) => (
          <FeatureNode key={node.label} node={node} nodeRef={outputRefs[i]} />
        ))}
      </div>

      {/* Beams: hidden for users who turn off animations (the icons stay) */}
      <div className="text-navy-foreground motion-reduce:hidden">
        {inputRefs.map((ref, i) => (
          <AnimatedBeam
            key={INPUTS[i].label}
            containerRef={containerRef}
            fromRef={ref}
            toRef={hubRef}
            pathColor="currentColor"
            pathOpacity={0.15}
            gradientStartColor={BEAM_FROM}
            gradientStopColor={BEAM_TO}
            duration={4}
            delay={i * 0.3}
          />
        ))}
        {outputRefs.map((ref, i) => (
          <AnimatedBeam
            key={OUTPUTS[i].label}
            containerRef={containerRef}
            fromRef={hubRef}
            toRef={ref}
            pathColor="currentColor"
            pathOpacity={0.15}
            gradientStartColor={BEAM_FROM}
            gradientStopColor={BEAM_TO}
            duration={4}
            delay={1.2 + i * 0.3}
          />
        ))}
      </div>
    </div>
  )
}
