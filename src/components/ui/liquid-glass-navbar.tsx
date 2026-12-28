"use client";

import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

const SPRING = { type: "spring", stiffness: 380, damping: 32 } as const;

type Link = { label: string; href: string };

export function LiquidGlassNavbar({ logo, items, cta }: { logo: ReactNode; items: Link[]; cta?: Link }) {
    const id = useId();
    const [isOpen, setIsOpen] = useState(false);
    const [hovered, setHovered] = useState<string | null>(null);
    const line = "absolute left-0 h-0.5 w-full rounded-full bg-current";

    return (
        <MotionConfig reducedMotion="user">
            <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-3">
                {/* Kept mostly opaque so dark text stays readable over the blue hero. */}
                <nav
                    aria-label="Main"
                    className="w-full max-w-3xl overflow-hidden rounded-[2rem] border border-white/60 bg-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_8px_32px_-8px_rgba(15,23,42,0.25)] backdrop-blur-2xl backdrop-saturate-200"
                >
                    <div className="flex h-14 items-center justify-between gap-3 pl-5 pr-2">
                        <a href="#" aria-label="CommLink, back to top">{logo}</a>
                        <ul className="hidden items-center md:flex" onMouseLeave={() => setHovered(null)}>
                            {items.map((item) => (
                                <li key={item.label}>
                                    <a
                                        href={item.href}
                                        onMouseEnter={() => setHovered(item.label)}
                                        onFocus={() => setHovered(item.label)}
                                        className="relative z-0 flex h-9 items-center px-3 text-sm font-medium text-slate-800 outline-none focus-visible:underline"
                                    >
                                        {hovered === item.label && (
                                            <motion.span
                                                layoutId={`${id}-lens`}
                                                transition={SPRING}
                                                className="absolute inset-0 -z-10 rounded-full bg-[#074799]/10"
                                            />
                                        )}
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <div className="flex items-center gap-1">
                            {cta && (
                                <a href={cta.href} className="hidden h-9 items-center rounded-full bg-[#074799] px-4 text-sm font-semibold text-white hover:bg-[#05336b] md:inline-flex">
                                    {cta.label}
                                </a>
                            )}
                            <button
                                type="button"
                                onClick={() => setIsOpen((open) => !open)}
                                aria-label={isOpen ? "Close menu" : "Open menu"}
                                aria-expanded={isOpen}
                                className="inline-flex size-11 items-center justify-center rounded-full text-slate-900 md:hidden"
                            >
                                <span className="relative block h-3 w-5" aria-hidden>
                                    <motion.span className={line} initial={false} transition={SPRING}
                                        animate={isOpen ? { top: "50%", rotate: 45 } : { top: "0%", rotate: 0 }} />
                                    <motion.span className={line} initial={false} transition={SPRING}
                                        animate={isOpen ? { top: "50%", rotate: -45 } : { top: "100%", rotate: 0 }} />
                                </span>
                            </button>
                        </div>
                    </div>
                    <AnimatePresence initial={false}>
                        {isOpen && (
                            <motion.ul
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden px-3 md:hidden"
                            >
                                {[...items, ...(cta ? [cta] : [])].map((item) => (
                                    <li key={item.label}>
                                        <a href={item.href} onClick={() => setIsOpen(false)} className="flex h-12 items-center rounded-2xl px-4 text-lg font-medium text-slate-900">
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </motion.ul>
                        )}
                    </AnimatePresence>
                </nav>
            </header>
        </MotionConfig>
    );
}
