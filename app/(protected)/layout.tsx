import SplashScreen from '@/components/layout/splash-screen'
import { authKeys } from '@/features/auth/api/auth.queries'
import { getQueryClient } from '@/lib/query/get-query-client'
import { getCurrentUser } from '@/lib/server/session'
import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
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
    if (!user) redirect("logout")
    const queryClient = getQueryClient();
    queryClient.setQueryData(authKeys.me(), user)
    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            {children}
        </HydrationBoundary>
    )
}

export default PrivateLayout