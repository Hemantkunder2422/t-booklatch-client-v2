/** White card used by the public auth pages (login, invite, …). Content is centered and fits one screen. */
export function AuthCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex w-full flex-col justify-center rounded-3xl bg-card px-6 py-8 text-card-foreground shadow-xl sm:px-10 short:py-5">
      <div className="mx-auto flex w-full max-w-sm flex-col gap-6 short:gap-4">
        {children}
      </div>
    </div>
  )
}
