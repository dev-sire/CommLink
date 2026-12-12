import Link from "next/link";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";

import { cn } from "@/lib/utils";
import styles from "./landing.module.css";
import { Mark } from "./mark";
import { ChatDemo } from "./chat-demo";
import { FeatureRows } from "./feature-rows";
import { GetStarted, SelfHost } from "./get-started";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const SIGN_UP = "/auth?flow=signUp";
const SIGN_IN = "/auth";

const focus =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300";

export const LandingPage = ({ isSignedIn = false }: { isSignedIn?: boolean }) => {
    const cta = isSignedIn
        ? { href: "/home", label: "Open CommLink" }
        : { href: SIGN_UP, label: "Create a workspace" };

    return (
    <div className={cn(display.variable, body.variable, styles.root, "min-h-full bg-white")}>
        <div className="bg-[#001a6e] text-white">
            <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
                <Link href="/" className={cn("flex items-center gap-x-2.5 rounded-md", focus)}>
                    {/* <Mark className="size-8" /> */}
                    <img src="/logo.svg" alt="logo" className="size-24" />
                    {/* <span className={`${styles.display} text-xl font-bold`}>CommLink</span> */}
                </Link>
                <nav className="flex items-center gap-x-1 text-[15px] sm:gap-x-2" aria-label="Main">
                    <a href="#features" className={cn("hidden rounded-md px-3 py-2 text-[#dbe4ff] hover:text-white md:block", focus)}>
                        Features
                    </a>
                    <a href="#get-started" className={cn("hidden rounded-md px-3 py-2 text-[#dbe4ff] hover:text-white md:block", focus)}>
                        Get started
                    </a>
                    {!isSignedIn && (
                        <Link href={SIGN_IN} className={cn("rounded-md px-3 py-2 text-[#dbe4ff] hover:text-white", focus)}>
                            Sign in
                        </Link>
                    )}
                    <Link
                        href={cta.href}
                        className={cn("rounded-md bg-white px-4 py-2 font-semibold text-[#001a6e] transition hover:bg-[#e3ecfb]", focus)}
                    >
                        {cta.label}
                    </Link>
                </nav>
            </header>

            <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
                <div>
                    <h1 className={`${styles.display} text-[clamp(2.5rem,5.2vw,4.25rem)] font-bold leading-[1.02]`}>
                        Team chat that keeps every conversation in its place.
                    </h1>
                    <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-[#c9d4f5]">
                        CommLink gives your team channels for every topic, threads for side discussions and
                        direct messages for everything else. Messages arrive live, and drafts follow you from
                        device to device.
                    </p>
                    <div className="mt-9 flex flex-wrap gap-3">
                        <Link
                            href={cta.href}
                            className={cn("rounded-md bg-white px-6 py-3.5 font-semibold text-[#001a6e] transition hover:bg-[#e3ecfb]", focus)}
                        >
                            {cta.label}
                        </Link>
                        {!isSignedIn && (
                            <Link
                                href={SIGN_IN}
                                className={cn("rounded-md border border-white/35 px-6 py-3.5 font-semibold transition hover:bg-white/10", focus)}
                            >
                                Sign in
                            </Link>
                        )}
                    </div>
                    {!isSignedIn && (
                        <p className="mt-4 text-sm text-[#c9d4f5]">Sign up with email, GitHub or Google.</p>
                    )}
                </div>
                <div className="lg:justify-self-end">
                    <ChatDemo />
                </div>
            </section>
        </div>

        <section id="features" className="scroll-mt-6 bg-[#eef3fb] py-20 sm:py-28">
            <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
                <h2 className={`${styles.display} mb-12 max-w-[20ch] text-4xl font-bold leading-[1.05] sm:text-5xl`}>
                    Channels, threads, direct messages and the small things in between
                </h2>
                <FeatureRows />
            </div>
        </section>

        <GetStarted cta={cta} />
        <SelfHost />

        <section className="bg-[#001a6e] py-20 text-white sm:py-24">
            <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
                <h2 className={`${styles.display} max-w-[22ch] text-3xl font-bold leading-tight sm:text-4xl`}>
                    Start a workspace for your team.
                </h2>
                <div className="flex flex-wrap gap-3">
                    <Link
                        href={cta.href}
                        className={cn("rounded-md bg-white px-6 py-3.5 font-semibold text-[#001a6e] transition hover:bg-[#e3ecfb]", focus)}
                    >
                        {cta.label}
                    </Link>
                    {!isSignedIn && (
                        <Link
                            href={SIGN_IN}
                            className={cn("rounded-md border border-white/35 px-6 py-3.5 font-semibold transition hover:bg-white/10", focus)}
                        >
                            Sign in
                        </Link>
                    )}
                </div>
            </div>
        </section>

        <footer className="bg-[#001a6e] pb-10 text-sm text-[#c9d4f5]">
            <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-white/15 px-5 pt-6 sm:px-8">
                <span className="flex items-center gap-x-2 text-white">
                    <Mark className="size-6" />
                    CommLink
                </span>
                <span>
                    Built by{" "}
                    <a
                        href="https://github.com/dev-sire"
                        className={cn("rounded underline underline-offset-4 hover:text-white", focus)}
                    >
                        Aman Shahid
                    </a>
                </span>
            </div>
        </footer>
    </div>
    );
};
