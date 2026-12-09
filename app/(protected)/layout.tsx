import AppSidebar from '@/components/layout/app-sidebar'
import FeatureGuard from '@/components/layout/feature-guard'
import SplashScreen from '@/components/layout/splash-screen'
import { AnimatedThemeToggler } from '@/components/ui/animated-theme-toggler'
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { authKeys } from '@/features/auth/api/auth.queries'
import { getQueryClient } from '@/lib/query/get-query-client'
import { getCurrentUser, getMyAccess } from '@/lib/server/session'
import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import React, { Suspense } from 'react'

const PrivateLayout = ({ children }: LayoutProps<"/">) => {
    return (
        <Suspense fallback={<SplashScreen />}>
            <AuthGate>
                {children}
            </AuthGate>
        </Suspense>
    )
}

const AuthGate = async ({ children }: { children: React.ReactNode }) => {
    const user = await getCurrentUser();
    if (!user || user.userType! === "Tenant") redirect("/logout")
    const access = await getMyAccess()
    const sidebarOpen = (await cookies()).get("sidebar_state")?.value !== "false"
    const queryClient = getQueryClient();
    queryClient.setQueryData(authKeys.me(), user)
    queryClient.setQueryData(authKeys.access(), access)
    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            <SidebarProvider defaultOpen={sidebarOpen}>
                <AppSidebar />
                <SidebarInset className="h-svh overflow-hidden">
                    <header className="flex h-12 items-center gap-2 border-b px-4">
                        <SidebarTrigger />
                        <AnimatedThemeToggler className="ml-auto inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground [&_svg]:size-4" />
                    </header>
                    <div className="flex-1 overflow-y-auto p-6"><FeatureGuard>{children}</FeatureGuard></div>
                </SidebarInset>
            </SidebarProvider>
            {children}
        </HydrationBoundary>

    )
}

export default PrivateLayout