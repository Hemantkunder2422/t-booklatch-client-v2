import PublicBackground from "@/components/layout/public-background";
import { LineShadowText } from "@/components/ui/line-shadow-text";

const PublicLayout = ({ children }: LayoutProps<"/">) => {
    return (
        <div className="flex min-h-screen bg-navy ">
            {/* Brand panel: animated grid on navy, hidden on mobile */}
            <aside className="relative hidden flex-2 overflow-hidden text-navy-foreground md:flex">
                <PublicBackground />
                <div className="relative z-10 flex w-full flex-col justify-between p-10 lg:p-14">
                    <span className="text-lg font-semibold tracking-tight">Booklatch</span>

                    <div className="max-w-md space-y-4">
                        <LineShadowText as="h1" shadowColor="white" className="font-heading text-4xl leading-tight font-semibold">The trusted way to manage every venue.</LineShadowText>
                        <p className="text-lg text-navy-foreground/70">
                            Bookings, availability, and revenue — beautifully organized in one
                            modern platform.
                        </p>
                    </div>
                    <p className="text-sm text-navy-foreground/50">
                        © 2026 Booklatch. All rights reserved.
                    </p>
                </div>
            </aside>

            {/* Form panel */}
            <div className="w-full flex flex-1 items-center justify-center m-5 ">{children}</div>
        </div>
    );
};

export default PublicLayout;
