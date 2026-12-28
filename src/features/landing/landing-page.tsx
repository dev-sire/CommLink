import Link from "next/link";
import Image from "next/image";
import { CSSProperties } from "react";
import { Bricolage_Grotesque, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import { ArrowRight, Hash } from "lucide-react";

import { cn } from "@/lib/utils";
import styles from "./landing.module.css";
import { ChatDemo } from "./chat-demo";
import { FeatureRows } from "./feature-rows";
import { GetStarted, SelfHost } from "./get-started";
import { FaqList } from "./faq";
import { Reveal } from "./reveal";
import { SiteHeader } from "./site-header";
import { ScrollProgress } from "./scroll-progress";

const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const faqs: [string, string][] = [
    ["Do I need to install anything?", "No. CommLink runs in your browser."],
    ["How do teammates join?", "Open the workspace menu, choose Invite people, then share the link and the six-character join code."],
    ["Who can create channels?", "Workspace admins create channels. Everyone in the workspace can read and post in them."],
    ["How can I sign in?", "With an email and password, GitHub or Google."],
    ["Can I run it myself?", "Yes. CommLink is a Next.js app on Convex, and you can deploy your own copy."],
];

const SIGN_UP = "/auth?flow=signUp";
const SIGN_IN = "/auth";

const HEADLINE = "Team chat that keeps every conversation in its place.";
const GRADIENT_WORDS = new Set(["every", "conversation"]);

const TICKER_CHANNELS = [
    "general",
    "launch-plans",
    "design-review",
    "standup",
    "announcements",
    "engineering",
    "design",
    "support",
    "marketing",
    "random",
];

const FLOAT_CHIPS = [
    { label: "👍 2", className: "-left-4 top-20 lg:-left-12", d: "0s", r: "-8deg" },
    { label: "🎉", className: "-right-4 top-40 lg:-right-12", d: "1.1s", r: "6deg" },
    { label: "💬 3 replies", className: "-left-4 bottom-24 lg:-left-16", d: "2s", r: "4deg" },
    { label: "🚀 1", className: "-right-4 bottom-16 lg:-right-10", d: "0.6s", r: "-5deg" },
];

// const focusLight =
//     "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#074799]";

const focus =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300";

export const LandingPage = ({ isSignedIn = false }: { isSignedIn?: boolean }) => {
    const cta = isSignedIn
        ? { href: "/home", label: "Open CommLink" }
        : { href: SIGN_UP, label: "Create a workspace" };

    return (
        <div className={cn(body.variable, display.variable, mono.variable, styles.root, "min-h-full bg-white")}>
            <ScrollProgress />
            <SiteHeader cta={cta} isSignedIn={isSignedIn} />

            {/* ---------------- Hero ---------------- */}
            <div className="relative overflow-hidden bg-[#050d2b] text-white">
                <div className={cn(styles.heroGrid, "absolute inset-0")} aria-hidden="true" />
                <div className="absolute -top-44 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-[#2f6bff]/25 blur-[120px]" aria-hidden="true" />
                <div className="absolute right-[6%] top-32 h-64 w-64 rounded-full bg-[#36c5f0]/15 blur-[100px]" aria-hidden="true" />
                <div className="absolute left-[4%] top-72 h-64 w-64 rounded-full bg-[#e01e5a]/10 blur-[110px]" aria-hidden="true" />

                <section className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-16 text-center sm:px-8 sm:pt-24">
                    <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 backdrop-blur transition-colors duration-300 hover:border-white/25">
                        <span className={cn(styles.pulseDot, "size-2 rounded-full bg-[#2eb67d]")} aria-hidden="true" />
                        <span className={cn(styles.mono, "text-xs uppercase tracking-[0.18em] text-[#c9d4f5]")}>
                            Open source
                        </span>
                        <span className="text-white/25" aria-hidden="true">·</span>
                        <span className="text-xs text-[#9fb3e8]">Next.js, TypeScript &amp; Convex</span>
                    </div>

                    <h1
                        className={cn(
                            styles.display,
                            "mx-auto max-w-[18ch] text-balance text-[clamp(2.5rem,5.6vw,4.5rem)] font-bold leading-[1.05]"
                        )}
                    >
                        {HEADLINE.split(" ").map((word, i) => (
                            <span
                                key={`${word}-${i}`}
                                className={cn(
                                    styles.heroWord,
                                    GRADIENT_WORDS.has(word) && styles.gradientText
                                )}
                                style={{ "--wd": `${0.15 + i * 0.07}s` } as CSSProperties}
                            >
                                {word}{" "}
                            </span>
                        ))}
                    </h1>

                    <p className="mx-auto mt-6 max-w-[56ch] text-lg leading-relaxed text-[#c9d4f5]">
                        CommLink gives your team channels for every topic, threads for side discussions and
                        direct messages for everything else. Messages arrive live, and drafts follow you from
                        device to device.
                    </p>

                    <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                        <Link
                            href={cta.href}
                            className={cn(
                                styles.shine,
                                "group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-[#050d2b] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-12px_rgba(255,255,255,0.45)]",
                                focus
                            )}
                        >
                            {cta.label}
                            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                        {!isSignedIn && (
                            <Link
                                href={SIGN_IN}
                                className={cn(
                                    "rounded-full border border-white/25 bg-white/5 px-7 py-3.5 font-semibold backdrop-blur transition-all duration-300 hover:border-white/40 hover:bg-white/10",
                                    focus
                                )}
                            >
                                Sign in
                            </Link>
                        )}
                    </div>
                    {!isSignedIn && (
                        <p className="mt-4 text-sm text-[#c9d4f5]">
                            Sign up with email, GitHub or Google.
                        </p>
                    )}

                    {/* Demo with floating reaction chips + gradient ring */}
                    <div className="relative mx-auto mt-14 w-full max-w-[980px]">
                        {FLOAT_CHIPS.map((chip) => (
                            <span
                                key={chip.label}
                                aria-hidden="true"
                                style={{ "--fd": chip.d, "--fr": chip.r } as CSSProperties}
                                className={cn(
                                    styles.floatChip,
                                    "absolute z-10 hidden items-center gap-1.5 rounded-full border border-white/40 bg-white/95 px-3.5 py-1.5 text-sm font-semibold text-[#0e1730] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)] md:flex",
                                    chip.className
                                )}
                            >
                                {chip.label}
                            </span>
                        ))}
                        <div className="rounded-[18px] bg-gradient-to-br from-[#36c5f0] via-[#7c8cf8] to-[#e01e5a] p-[1.5px] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)]">
                            <div className="overflow-hidden rounded-[17px]">
                                <ChatDemo />
                            </div>
                        </div>
                        <p className="mt-4 text-center text-sm text-[#c9d4f5]">
                            This is a working demo. Send a message or tap a reaction.
                        </p>
                    </div>
                </section>
            </div>

            {/* ---------------- Channel marquee ---------------- */}
            <div className="border-y border-white/10 bg-[#040a20] py-5" aria-hidden="true">
                <div className={styles.marquee}>
                    <div className={cn(styles.marqueeTrack, "items-center")}>
                        {[...TICKER_CHANNELS, ...TICKER_CHANNELS].map((name, i) => (
                            <span
                                key={`${name}-${i}`}
                                className={cn(
                                    styles.mono,
                                    "flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-[#7f96d8]"
                                )}
                            >
                                <Hash className="size-3.5 text-[#36c5f0]" />
                                {name}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* ---------------- Built with ---------------- */}
            <div className="border-b border-[#e3e9f5] bg-white px-5 py-6">
                <Reveal className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-2">
                    <p className="sr-only">
                        Built with Next.js, TypeScript and Convex, with sign-in through Convex Auth.
                    </p>
                    <span className={cn(styles.mono, "text-xs uppercase tracking-[0.2em] text-[#8a99c0]")}>
                        Built with
                    </span>
                    {["Next.js", "TypeScript", "Convex", "Convex Auth"].map((tech) => (
                        <span
                            key={tech}
                            className="rounded-full border border-[#d9e2f4] bg-[#f6f8fd] px-3 py-1 text-sm text-[#3b4766] transition-colors duration-300 hover:border-[#074799]/40 hover:text-[#074799]"
                        >
                            {tech}
                        </span>
                    ))}
                </Reveal>
            </div>

            {/* ---------------- Features ---------------- */}
            <section id="features" className="scroll-mt-20 bg-[#eef3fb] py-20 sm:py-28">
                <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
                    <Reveal>
                        <p className="mb-4 flex items-center gap-2">
                            <span className="h-px w-6 bg-[#074799]" aria-hidden="true" />
                            <span className={cn(styles.mono, "text-xs font-medium uppercase tracking-[0.22em] text-[#074799]")}>
                                Features
                            </span>
                        </p>
                        <h2
                            className={cn(
                                styles.display,
                                "mb-12 max-w-[20ch] text-balance text-4xl font-bold leading-[1.05] sm:text-5xl"
                            )}
                        >
                            Channels, threads, direct messages and the small things in between
                        </h2>
                    </Reveal>
                    <FeatureRows />
                </div>
            </section>

            <GetStarted cta={cta} />
            <SelfHost />

            {/* ---------------- FAQ ---------------- */}
            <section id="faq" className="scroll-mt-20 py-20 sm:py-24">
                <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
                    <Reveal>
                        <h2 className={cn(styles.display, "mb-8 text-center text-3xl font-bold sm:text-4xl")}>
                            Questions and answers
                        </h2>
                    </Reveal>
                    <Reveal delay={0.08}>
                        <FaqList faqs={faqs} />
                    </Reveal>
                </div>
            </section>

            {/* ---------------- Final CTA ---------------- */}
            <section className="relative overflow-hidden bg-[#050d2b] py-20 text-white sm:py-24">
                <div className={cn(styles.heroGrid, "absolute inset-0 opacity-60")} aria-hidden="true" />
                <div
                    className="absolute -bottom-44 left-1/2 h-[360px] w-[700px] -translate-x-1/2 rounded-full bg-[#2f6bff]/20 blur-[110px]"
                    aria-hidden="true"
                />
                <Reveal className="relative mx-auto flex w-full max-w-6xl flex-col items-start gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
                    <h2 className={cn(styles.display, "max-w-[22ch] text-3xl font-bold leading-tight sm:text-4xl")}>
                        Start a <span className={styles.gradientText}>workspace</span> for your team.
                    </h2>
                    <div className="flex flex-wrap gap-3">
                        <Link
                            href={cta.href}
                            className={cn(
                                styles.shine,
                                "group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-[#050d2b] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-12px_rgba(255,255,255,0.45)]",
                                focus
                            )}
                        >
                            {cta.label}
                            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                        {!isSignedIn && (
                            <Link
                                href={SIGN_IN}
                                className={cn(
                                    "rounded-full border border-white/25 bg-white/5 px-6 py-3.5 font-semibold backdrop-blur transition-all duration-300 hover:border-white/40 hover:bg-white/10",
                                    focus
                                )}
                            >
                                Sign in
                            </Link>
                        )}
                    </div>
                </Reveal>
            </section>

            {/* ---------------- Footer ---------------- */}
            <footer className="bg-[#050d2b] pb-10 text-sm text-[#c9d4f5]">
                <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 pt-6 sm:px-8">
                    <span className="flex items-center">
                        <Image
                            src="/logo-light.svg"
                            alt="CommLink"
                            width={2000}
                            height={424}
                            className="h-6 w-auto opacity-80"
                        />
                    </span>
                    <span>
                        Built by{" "}
                        <a
                            href="https://github.com/dev-sire"
                            className={cn("rounded underline underline-offset-4 transition-colors hover:text-white", focus)}
                        >
                            Aman Shahid
                        </a>
                    </span>
                </div>
            </footer>
        </div>
    );
};