import { BrandHero } from "@/components/layout/brand-hero";
import { BrandMark } from "@/components/layout/brand-mark";
import { FeatureBeams } from "@/components/layout/feature-beams";
import { PublicBackground } from "@/components/layout/public-background";

const PublicLayout = ({ children }: LayoutProps<"/">) => {
  return (
    // Exactly one screen tall: the page never scrolls (svh = visible height on mobile too)
    <div className="flex h-svh overflow-hidden bg-navy">
      {/* Brand panel: per-route animated background, hidden on mobile */}
      <aside className="relative hidden flex-1 overflow-hidden text-navy-foreground md:flex">
        <PublicBackground />

        <div className="relative z-10 flex w-full flex-col justify-between gap-8 p-10 lg:p-14 short:p-8">
          <BrandMark />

          <div className="max-w-lg space-y-10 short:space-y-6">
            <BrandHero />

            <FeatureBeams />
          </div>

          <p className="text-caption text-navy-muted-foreground">
            © 2026 Booklatch. All rights reserved.
          </p>
        </div>
      </aside>

      {/* Form panel: full width on mobile, fixed width beside the brand panel */}
      <main className="flex w-full p-3 sm:p-5 md:w-120 md:shrink-0 lg:w-136 short:p-3">
        {children}
      </main>
    </div>
  );
};

export default PublicLayout;
