"use client"

import { usePathname } from "next/navigation"

import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern"
import { FlickeringGrid } from "@/components/ui/flickering-grid"
import { HexagonPattern } from "@/components/ui/hexagon-pattern"
import { cn } from "@/lib/utils"

// Shared by every background: fill the panel and fade out toward the edges
const BG_BASE =
    "absolute inset-0 mask-[radial-gradient(ellipse_at_center,white,transparent_80%)]"

function backgroundFor(segment: string | undefined) {
    switch (segment) {
        case "login":
            return (
                <FlickeringGrid
                    className={cn(BG_BASE, "motion-reduce:hidden")}
                    color="#38BDF8" // canvas can't read CSS variables; this is the cyan --info tone
                    squareSize={4}
                    gridGap={6}
                    maxOpacity={0.5}
                    flickerChance={0.1}
                />
            )
        case "register":
            return (
                <HexagonPattern
                    className={cn(BG_BASE, "fill-transparent stroke-info/30")}
                    gap={20}
                    radius={50}
                    x={-1}
                    y={-1}
                />
            )
        case "invite":
            return (
                <AnimatedGridPattern
                    // stroke = grid lines; text color = the fading squares (they use currentColor)
                    className={cn(BG_BASE, "fill-transparent stroke-info/20 text-info motion-reduce:hidden")}
                    numSquares={30}
                    maxOpacity={0.25}
                    duration={3}
                />
            )
        default:
            return null // plain navy panel
    }
}

export function PublicBackground() {
    return backgroundFor(usePathname().split("/")[1])
}
