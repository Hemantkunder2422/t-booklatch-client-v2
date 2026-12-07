import { CalendarCheck } from "lucide-react"

const SplashScreen = () => {
    return (
        <div role="status" aria-live="polite" className="flex-h-svh flex-col items-center justify-center gap-4 bg-background">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-navy text-navy-foreground  animate pulse motion-reduce:animate-none ">
                <CalendarCheck className="size-7" aria-hidden="true" />
            </div>
            <p className="text-label text-muted-foreground ">Loading your workspace...</p>
        </div>
    )
}

export default SplashScreen