"use client"

import { accessQuery, meQuery } from "@/features/auth/api/auth.queries"
import { useSuspenseQuery } from "@tanstack/react-query"
import { usePathname } from "next/navigation"
import { Nav } from "./nav-items"
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarRail } from "../ui/sidebar"
import Link from "next/link"
import { BrandMark } from "./brand-mark"

const AppSidebar = () => {
    const pathname = usePathname()
    const { data: access } = useSuspenseQuery(accessQuery())
    const { data: user } = useSuspenseQuery(meQuery())

    const groups = Nav
        .map((g) => ({ ...g, items: g.items.filter((i) => access.permissions[i.feature]) }))
        .filter((g) => g.items.length > 0)

    const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href))

    return (
        <Sidebar collapsible="icon">
            <SidebarHeader><BrandMark /></SidebarHeader>
            <SidebarContent>
                {
                    groups.map((g) => (
                        <SidebarGroup key={g.label}>
                            <SidebarGroupLabel>{g.label}</SidebarGroupLabel>
                            <SidebarMenu>
                                {g.items.map((item) => (
                                    <SidebarMenuItem key={item.href}>
                                        <SidebarMenuButton render={<Link href={item.href} />} isActive={isActive(item.href)} tooltip={item.label}>
                                            <item.icon />
                                            <span>{item.label}</span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                ))}
                            </SidebarMenu>
                        </SidebarGroup>
                    ))
                }
            </SidebarContent>
            <SidebarFooter>

            </SidebarFooter>
            <SidebarRail />

        </Sidebar>
    )
}

export default AppSidebar