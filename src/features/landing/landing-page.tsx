import Link from "next/link";
import Image from "next/image";
import { Hanken_Grotesk } from "next/font/google";

import { cn } from "@/lib/utils";
import styles from "./landing.module.css";
import { ChatDemo } from "./chat-demo";
import { FeatureRows } from "./feature-rows";
import { GetStarted, SelfHost } from "./get-started";

const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const faqs = [
    ["Do I need to install anything?", "No. CommLink runs in your browser."],
    ["How do teammates join?", "Open the workspace menu, choose Invite people, then share the link and the six-character join code."],
    ["Who can create channels?", "Workspace admins create channels. Everyone in the workspace can read and post in them."],
    ["How can I sign in?", "With an email and password, GitHub or Google."],
    ["Can I run it myself?", "Yes. CommLink is a Next.js app on Convex, and you can deploy your own copy."],
];

const SIGN_UP = "/auth?flow=signUp";
const SIGN_IN = "/auth";

const focusLight =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#074799]";

const focus =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300";

export const LandingPage = ({ isSignedIn = false }: { isSignedIn?: boolean }) => {
    const cta = isSignedIn
        ? { href: "/home", label: "Open CommLink" }
        : { href: SIGN_UP, label: "Create a workspace" };

    return (
    <div className={cn(body.variable, styles.root, "min-h-full bg-white")}>
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#001a6e] text-white">
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
                <Link href="/" aria-label="CommLink home" className={cn("shrink-0 rounded-md", focus)}>
                    <Image src="/logo-light.svg" alt="CommLink" width={2000} height={424} priority className="h-7 w-auto sm:h-8" />
                </Link>
                <nav className="flex items-center gap-x-1 text-[15px] sm:gap-x-2" aria-label="Main">
                    <a href="#features" className={cn("hidden rounded-md px-3 py-2 text-[#c9d4f5] hover:text-white md:block", focus)}>
                        Features
                    </a>
                    <a href="#get-started" className={cn("hidden rounded-md px-3 py-2 text-[#c9d4f5] hover:text-white md:block", focus)}>
                        Get started
                    </a>
                    <a href="#faq" className={cn("hidden rounded-md px-3 py-2 text-[#c9d4f5] hover:text-white md:block", focus)}>
                        FAQ
                    </a>
                    {!isSignedIn && (
                        <Link href={SIGN_IN} className={cn("rounded-md px-3 py-2 text-[#c9d4f5] hover:text-white", focus)}>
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
            </div>
        </header>

        <div className="bg-[#001a6e] text-white">
            <section className="mx-auto w-full max-w-6xl px-5 pb-16 pt-16 text-center sm:px-8 sm:pt-24">
                <div>
                    <h1 className={`${styles.display} mx-auto max-w-[18ch] text-[clamp(2.5rem,5.6vw,4.5rem)] font-bold leading-[1.05]`}>
                        Team chat that keeps every conversation in its place.
                    </h1>
                    <p className="mx-auto mt-6 max-w-[56ch] text-lg leading-relaxed text-[#c9d4f5]">
                        CommLink gives your team channels for every topic, threads for side discussions and
                        direct messages for everything else. Messages arrive live, and drafts follow you from
                        device to device.
                    </p>
                    <div className="mt-9 flex flex-wrap justify-center gap-3">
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
                <div className="mt-14 flex justify-center">
                    <ChatDemo />
                </div>
            </section>
        </div>

        <p className="border-b border-[#e3e9f5] px-5 py-6 text-center text-[#3b4766]">
            Built with Next.js, TypeScript and Convex, with sign-in through Convex Auth.
        </p>

        <section id="features" className="scroll-mt-20 bg-[#eef3fb] py-20 sm:py-28">
            <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
                <h2 className={`${styles.display} mb-12 max-w-[20ch] text-4xl font-bold leading-[1.05] sm:text-5xl`}>
                    Channels, threads, direct messages and the small things in between
                </h2>
                <FeatureRows />
            </div>
        </section>

        <GetStarted cta={cta} />
        <SelfHost />

        <section id="faq" className="scroll-mt-20 py-20 sm:py-24">
            <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
                <h2 className={`${styles.display} mb-8 text-center text-3xl font-bold sm:text-4xl`}>Questions and answers</h2>
                {faqs.map(([q, a]) => (
                    <details key={q} className="border-b border-[#d3dcef]">
                        <summary className={cn("cursor-pointer py-5 text-lg font-semibold", focusLight)}>{q}</summary>
                        <p className="pb-5 leading-relaxed text-[#3b4766]">{a}</p>
                    </details>
                ))}
            </div>
        </section>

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
                <span className="flex items-center">
                    <Image src="/logo-light.svg" alt="CommLink" width={2000} height={424} className="h-6 w-auto" />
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
