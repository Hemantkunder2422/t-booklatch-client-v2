"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSuspenseQuery } from "@tanstack/react-query"
import { LockIcon } from "lucide-react"
import { accessQuery } from "@/features/auth/api/auth.queries"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Nav } from "./nav-items"

const matches = (pathname: string, href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)

/**
 * Hides a page whose feature the user lost (role or plan change) while signed in.
 * The feature comes from the nav config, so pages need no wiring; routes not in
 * the nav render as-is. UX only: Nest still enforces access with a 403.
 */
const FeatureGuard = ({ children }: { children: React.ReactNode }) => {
    const pathname = usePathname()
    const { data: access } = useSuspenseQuery(accessQuery())

    const item = Nav.flatMap((g) => g.items).find((i) => matches(pathname, i.href))
    if (!item || access.permissions[item.feature]) return children

    return (
        <Empty className="h-full">
            <EmptyHeader>
                <EmptyMedia variant="icon"><LockIcon /></EmptyMedia>
                <EmptyTitle>No access to {item.label}</EmptyTitle>
                <EmptyDescription>
                    Your role no longer includes this page. Ask your account owner if you need it.
                </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
                <Button nativeButton={false} render={<Link href="/" />}>Go to dashboard</Button>
            </EmptyContent>
        </Empty>
    )
}

export default FeatureGuard
