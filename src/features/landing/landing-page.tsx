import Link from "next/link";
import Image from "next/image";
import { Caveat, JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import styles from "./landing.module.css";
import { ChatDemo } from "./chat-demo";
import { FeatureRows } from "./feature-rows";
import { GetStarted, SelfHost } from "./get-started";
import { FaqList } from "./faq";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { SiConvex, SiNextdotjs, SiRadixui, SiReact, SiShadcnui, SiTailwindcss, SiTypescript } from "react-icons/si";
import { Reveal } from "./reveal";
import { SiteHeader } from "./site-header";
import { CtaFooter } from "@/components/ui/cta-footer";
import VideoPlayer from "@/components/ui/video-player";
import { ScrollProgress } from "./scroll-progress";

const sans = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const hand = Caveat({ subsets: ["latin"], variable: "--font-hand", display: "swap" });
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

const STACK = [
    { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
    { name: "React", icon: SiReact, color: "#149ECA" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    { name: "Convex", icon: SiConvex, color: "#EE342F" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    { name: "Radix UI", icon: SiRadixui, color: "#161618" },
    { name: "shadcn/ui", icon: SiShadcnui, color: "#000000" },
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
        <div className={cn(sans.variable, hand.variable, mono.variable, styles.root, "min-h-full bg-white")}>
            <ScrollProgress />
            <SiteHeader cta={cta} isSignedIn={isSignedIn} />

            {/* ---------------- Hero ---------------- */}
            <div className={cn(styles.backdrop, "text-white")}>
                <section className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-28 text-center sm:px-8 sm:pt-32">
                    <Image
                        src="/logo-light.svg"
                        alt="CommLink"
                        width={2000}
                        height={424}
                        priority
                        className="mx-auto mb-10 h-14 w-auto sm:h-20"
                    />

                    <h1 className={cn(styles.display, "mx-auto max-w-[17ch] text-balance text-[clamp(2.4rem,5.2vw,4.25rem)] font-semibold leading-[1.08]")}>
                        Team chat that keeps every conversation in its place.
                    </h1>

                    <p className="mx-auto mt-6 max-w-[56ch] text-lg leading-relaxed text-[#dce7f8]">
                        CommLink is open source. It gives your team channels for every topic, threads for side discussions and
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
                        <p className="mt-5 flex flex-wrap items-center justify-center gap-x-2 text-sm text-[#dce7f8]">
                            Sign up with email,
                            <FaGithub className="size-4" aria-hidden="true" /> GitHub or
                            <span className="flex size-5 items-center justify-center rounded-full bg-white">
                                <FcGoogle className="size-3.5" aria-hidden="true" />
                            </span>
                            Google.
                        </p>
                    )}

                    <div className="relative mx-auto mt-12 w-full max-w-[980px]">
                        <p className={cn(styles.hand, "mb-2 -rotate-1 text-right text-2xl text-[#ffe27a]")}>
                            go on, type something — it works ↓
                        </p>
                        <div className="overflow-hidden rounded-xl shadow-[0_40px_80px_-32px_rgba(2,12,36,0.75)]">
                            <ChatDemo />
                        </div>
                    </div>
                </section>
            </div>

            {/* ---------------- Built with ---------------- */}
            <div className="border-b border-[#e3e9f5] bg-white px-5 py-9 text-center">
                <p className="mb-5 text-sm text-[#5a6684]">Built with</p>
                <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-5">
                    {STACK.map(({ name, icon: Icon, color }) => (
                        <li key={name} className="flex items-center gap-2.5 text-lg font-semibold text-[#161b2c]">
                            <Icon className="size-7" style={{ color }} aria-hidden="true" />
                            {name}
                        </li>
                    ))}
                </ul>
            </div>

            {/* ---------------- Demo video ---------------- */}
            <section id="demo" className="scroll-mt-24 bg-white px-5 py-20 sm:px-8">
                <h2 className={cn(styles.display, "mb-8 text-center text-3xl font-bold sm:text-4xl")}>
                    See CommLink in action
                </h2>
                <VideoPlayer src="/demo.mp4" />
            </section>

            {/* ---------------- Features ---------------- */}
            <section id="features" className="scroll-mt-20 bg-[#eef3fb] py-20 sm:py-28">
                <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
                    <Reveal>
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

            <CtaFooter cta={cta} isSignedIn={isSignedIn} />
        </div>
    );
};