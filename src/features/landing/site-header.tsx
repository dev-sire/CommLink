"use client";

import Image from "next/image";

import { cn } from "@/lib/utils";
import { LiquidGlassNavbar } from "@/components/ui/liquid-glass-navbar";

const items = [
    { label: "Demo", href: "#demo" },
    { label: "Features", href: "#features" },
    { label: "Get started", href: "#get-started" },
    { label: "FAQ", href: "#faq" },
];

export const SiteHeader = ({
    cta,
    isSignedIn,
}: {
    cta: { href: string; label: string };
    isSignedIn: boolean;
}) => {
    return (
        <LiquidGlassNavbar
            logo={
                <Image
                    src="/logo.svg"
                    alt="CommLink"
                    width={2000}
                    height={424}
                    priority
                    className={cn("h-6 w-auto")}
                />
            }
            items={isSignedIn ? items : [...items, { label: "Sign in", href: "/auth" }]}
            cta={cta}
        />
    );
};
