import { CalendarCheck } from "lucide-react"

import { cn } from "@/lib/utils"

/** Logo + product name. Text color is inherited, so it works on navy and on cards. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <CalendarCheck className="size-5" aria-hidden="true" />
      </span>
      <span className="text-h3">Booklatch</span>
    </div>
  )
}
