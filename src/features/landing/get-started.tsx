"use client";

import Link from "next/link";
import { CSSProperties, useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

import { cn } from "@/lib/utils";
import styles from "./landing.module.css";
import { Reveal } from "./reveal";

const JOIN_CODE = ["K", "7", "M", "2", "Q", "X"];
const STEP_COUNT = 5;

const steps = [
    {
        title: "Create your account",
        body: "Sign up with an email and password, or continue with GitHub or Google.",
    },
    {
        title: "Create a workspace",
        body: "Name it after your team or project. You become its admin.",
    },
    {
        title: "Add channels",
        body: "As admin, create a channel for each topic, such as #general or #launch-plans.",
    },
    {
        title: "Invite your team",
        body: "Open the workspace menu and choose Invite people. Share the link along with the six-character join code.",
        extra: (
            <span className="mt-3 flex gap-x-1.5" role="img" aria-label="Example join code K 7 M 2 Q X">
                {JOIN_CODE.map((char, i) => (
                    <span
                        key={i}
                        aria-hidden="true"
                        style={{ "--td": `${0.15 + i * 0.07}s` } as CSSProperties}
                        className={cn(
                            styles.tile,
                            "flex size-9 items-center justify-center rounded-md border border-[#b9c6e4] bg-white text-base font-semibold shadow-sm"
                        )}
                    >
                        {char}
                    </span>
                ))}
            </span>
        ),
    },
    {
        title: "Start talking",
        body: "Post in a channel, message a teammate directly, or reply to a message in a thread.",
    },
];

export const GetStarted = ({ cta }: { cta: { href: string; label: string } }) => {
    const listRef = useRef<HTMLOListElement>(null);
    const [progress, setProgress] = useState(0);

    // The guide line fills up as the reader scrolls through the steps.
    useEffect(() => {
        const onScroll = () => {
            const el = listRef.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const start = window.innerHeight * 0.6;
            const passed = Math.min(Math.max(start - rect.top, 0), rect.height);
            setProgress(rect.height > 0 ? passed / rect.height : 0);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);

    return (
        <section id="get-started" className="scroll-mt-20 bg-white py-20 sm:py-28">
            <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
                <Reveal className="lg:sticky lg:top-24 lg:self-start">
                    <p className="mb-4 flex items-center gap-2">
                        <span className="h-px w-6 bg-[#074799]" aria-hidden="true" />
                        <span className={cn(styles.mono, "text-xs font-medium uppercase tracking-[0.22em] text-[#074799]")}>
                            Get started
                        </span>
                    </p>
                    <h2 className={`${styles.display} text-4xl font-bold leading-[1.05] sm:text-5xl`}>
                        Up and running in five steps
                    </h2>
                    <p className="mt-5 max-w-[42ch] text-[17px] leading-relaxed text-[#3b4766]">
                        You don&apos;t need to install anything. Create a workspace, bring your team in, and start
                        your first conversation.
                    </p>
                    <Link
                        href={cta.href}
                        className={cn(
                            styles.shine,
                            "mt-8 inline-flex rounded-full bg-[#050d2b] px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#074799] hover:shadow-[0_16px_36px_-14px_rgba(7,71,153,0.6)]",
                            "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#074799]"
                        )}
                    >
                        {cta.label}
                    </Link>
                </Reveal>

                <ol ref={listRef} className="relative">
                    <span
                        className="absolute bottom-2 left-5 top-12 w-px bg-[#d9e2f4]"
                        aria-hidden="true"
                    />
                    <span
                        style={{ "--sp": progress } as CSSProperties}
                        className={cn(
                            styles.stepLineFill,
                            "absolute bottom-2 left-5 top-12 w-px bg-gradient-to-b from-[#2f6bff] to-[#36c5f0]"
                        )}
                        aria-hidden="true"
                    />
                    {steps.map((step, i) => (
                        <Reveal
                            as="li"
                            key={step.title}
                            delay={i * 0.05}
                            className="relative pb-10 pl-14 last:pb-0"
                        >
                            <span
                                data-active={progress >= (i + 0.35) / STEP_COUNT}
                                className={cn(
                                    styles.stepDot,
                                    styles.display,
                                    "absolute left-0 top-0 flex size-10 items-center justify-center rounded-full bg-[#eef3fb] text-lg font-semibold text-[#074799]"
                                )}
                                aria-hidden="true"
                            >
                                {i + 1}
                            </span>
                            <h3 className={`${styles.display} text-xl font-semibold`}>{step.title}</h3>
                            <p className="mt-1 max-w-[52ch] text-[17px] leading-relaxed text-[#3b4766]">
                                {step.body}
                            </p>
                            {step.extra}
                        </Reveal>
                    ))}
                </ol>
            </div>
        </section>
    );
};

const LINES = [
    "npm install",
    "npx convex dev   # leave running, it syncs your backend",
    "npm run dev      # in a second terminal",
];

export const SelfHost = () => {
    const termRef = useRef<HTMLDivElement>(null);
    const [started, setStarted] = useState(false);
    const [typed, setTyped] = useState<string[]>([]);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const el = termRef.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setStarted(true);
                    io.disconnect();
                }
            },
            { threshold: 0.4 }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    useEffect(() => {
        if (!started) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setTyped(LINES);
            return;
        }
        let line = 0;
        let char = 0;
        const out: string[] = [];
        const id = setInterval(() => {
            if (line >= LINES.length) {
                clearInterval(id);
                return;
            }
            const text = LINES[line];
            char += 1;
            out[line] = text.slice(0, char);
            setTyped([...out]);
            if (char >= text.length) {
                line += 1;
                char = 0;
            }
        }, 26);
        return () => clearInterval(id);
    }, [started]);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(LINES.join("\n"));
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
        } catch {
            // Clipboard unavailable — ignore.
        }
    };

    return (
        <section className="bg-[#eef3fb] py-20 sm:py-24">
            <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
                <Reveal>
                    <p className="mb-4 flex items-center gap-2">
                        <span className="h-px w-6 bg-[#074799]" aria-hidden="true" />
                        <span className={cn(styles.mono, "text-xs font-medium uppercase tracking-[0.22em] text-[#074799]")}>
                            Self-host
                        </span>
                    </p>
                    <h2 className={`${styles.display} text-3xl font-bold sm:text-4xl`}>Run your own copy</h2>
                    <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-[#3b4766]">
                        CommLink is a Next.js app on Convex. Install the dependencies, start Convex to create your
                        backend, then start the app.
                    </p>
                    <p className="mt-3 max-w-[46ch] text-[17px] leading-relaxed text-[#3b4766]">
                        Add your Convex Auth keys to the deployment, plus OAuth credentials if you want GitHub or
                        Google sign-in.
                    </p>
                </Reveal>

                <Reveal delay={0.1}>
                    <div
                        ref={termRef}
                        className="overflow-hidden rounded-2xl border border-[#0e1730]/20 bg-[#0e1730] shadow-[0_30px_70px_-30px_rgba(14,23,48,0.7)]"
                    >
                        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                            <span className="size-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
                            <span className="size-3 rounded-full bg-[#febc2e]" aria-hidden="true" />
                            <span className="size-3 rounded-full bg-[#28c840]" aria-hidden="true" />
                            <span className={cn(styles.mono, "ml-2 text-xs text-[#8ea0d0]")}>terminal</span>
                            <button
                                type="button"
                                onClick={copy}
                                className="ml-auto flex items-center gap-1.5 rounded-md border border-white/10 px-2.5 py-1 text-xs text-[#c9d4f5] transition hover:bg-white/10 hover:text-white"
                            >
                                {copied ? (
                                    <Check className="size-3.5 text-[#2eb67d]" />
                                ) : (
                                    <Copy className="size-3.5" />
                                )}
                                {copied ? "Copied" : "Copy"}
                            </button>
                        </div>
                        <div className={cn(styles.mono, "min-h-[132px] p-5 text-sm leading-7 text-[#dbe4ff]")}>
                            {!started
                                ? LINES.map((text, i) => (
                                      <div key={i} className="whitespace-pre opacity-40">
                                          <span className="mr-2 text-[#36c5f0]">$</span>
                                          {text}
                                      </div>
                                  ))
                                : typed.map((text, i) => (
                                      <div key={i} className="whitespace-pre">
                                          <span className="mr-2 text-[#36c5f0]">$</span>
                                          {text}
                                          {i === typed.length - 1 && (
                                              <span className={styles.caret} aria-hidden="true" />
                                          )}
                                      </div>
                                  ))}
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};