import type { LucideIcon } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Centered icon + message used when an invite can't be shown (not found, expired, server error). */
export function InviteProblem({
  icon: Icon,
  eyebrow,
  title,
  text,
}: {
  icon: LucideIcon;
  eyebrow?: string;
  title: string;
  text: string;
}) {
  return (
    <div className="flex flex-col items-center gap-4 py-4 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-destructive/10 text-destructive ring-8 ring-destructive/5">
        <Icon className="size-8" aria-hidden="true" />
      </span>
      <div className="space-y-1.5">
        {eyebrow && (
          <p className="text-caption text-muted-foreground">{eyebrow}</p>
        )}
        <h1 className="text-h1 text-foreground">{title}</h1>
        <p className="text-body text-muted-foreground">{text}</p>
      </div>
      <Link
        href="/login"
        className={cn(
          buttonVariants({ variant: "outline", size: "lg" }),
          "h-10 w-full",
        )}
      >
        Back to sign in
      </Link>
    </div>
  );
}
