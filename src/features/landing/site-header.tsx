"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { BookOpen, HelpCircle, Home, LayoutGrid } from "lucide-react";

import { cn } from "@/lib/utils";
import styles from "./landing.module.css";

const items = [
    { title: "Home", id: "top", icon: Home },
    { title: "Features", id: "features", icon: LayoutGrid },
    { title: "Get started", id: "get-started", icon: BookOpen },
    { title: "FAQ", id: "faq", icon: HelpCircle },
];

export const SiteHeader = ({
    cta,
    isSignedIn,
}: {
    cta: { href: string; label: string };
    isSignedIn: boolean;
}) => {
    const [active, setActive] = useState("top");
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const update = () => {
            setScrolled(window.scrollY > 12);
            const atEnd =
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 2;
            const passed = items.filter(({ id }) => {
                const el = document.getElementById(id);
                return el && el.getBoundingClientRect().top <= 120;
            });
            setActive(atEnd ? "faq" : passed.at(-1)?.id ?? "top");
        };
        update();
        window.addEventListener("scroll", update, { capture: true, passive: true });
        return () => window.removeEventListener("scroll", update, { capture: true });
    }, []);

    return (
        <header
            id="top"
            className={cn(
                "sticky top-0 z-50 text-white transition-all duration-500",
                scrolled
                    ? "border-b border-white/10 bg-[#050d2b]/85 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl"
                    : "border-b border-transparent bg-transparent"
            )}
        >
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
                <Link
                    href="/"
                    aria-label="CommLink home"
                    className="shrink-0 rounded-md transition-opacity hover:opacity-80"
                >
                    <Image
                        src="/logo-light.svg"
                        alt="CommLink"
                        width={2000}
                        height={424}
                        priority
                        className="h-7 w-auto sm:h-8"
                    />
                </Link>

                <nav className="hidden lg:block" aria-label="Sections">
                    <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1">
                        {items.map(({ title, id, icon: Icon }) => (
                            <li key={id}>
                                <a
                                    href={`#${id}`}
                                    className={cn(
                                        "flex h-8 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium text-[#c9d4f5] transition-all duration-300",
                                        "hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300",
                                        active === id && "bg-white text-[#050d2b] shadow-sm"
                                    )}
                                >
                                    <Icon className="size-3.5 shrink-0" />
                                    {title}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="flex items-center gap-x-1 text-[15px] sm:gap-x-2">
                    {!isSignedIn && (
                        <Link
                            href="/auth"
                            className="rounded-full px-3 py-2 text-[#c9d4f5] transition hover:text-white"
                        >
                            Sign in
                        </Link>
                    )}
                    <Link
                        href={cta.href}
                        className={cn(
                            styles.shine,
                            "rounded-full bg-white px-4 py-2 font-semibold text-[#050d2b] transition-all duration-300",
                            "hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-10px_rgba(255,255,255,0.6)]"
                        )}
                    >
                        {cta.label}
                    </Link>
                </div>
            </div>
        </header>
    );
};