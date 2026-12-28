"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { ChevronDown, Hash, MessageSquareText, SendHorizonal } from "lucide-react";
import { MdSend } from "react-icons/md";

import { cn } from "@/lib/utils";
import styles from "./landing.module.css";
import { ReactionPills } from "./reaction-pills";

const SARA = "#0f766e";
const OMAR = "#b45309";
const YOU = "#074799";

const Avatar = ({
    name,
    color,
    size = "size-9",
}: {
    name: string;
    color: string;
    size?: string;
}) => (
    <span
        className={cn(
            "flex shrink-0 items-center justify-center rounded-md text-sm font-semibold text-white",
            size
        )}
        style={{ background: color }}
        aria-hidden="true"
    >
        {name.charAt(0)}
    </span>
);

const NavItem = ({
    icon: Icon,
    label,
    active,
}: {
    icon?: typeof Hash;
    label: string;
    active?: boolean;
}) => (
    <div
        className={cn(
            "mx-2 flex h-7 cursor-default select-none items-center gap-x-1.5 rounded-md px-2 text-[13px] transition-colors",
            active
                ? "bg-white/90 font-semibold text-[#074799]"
                : "text-[#f9edffcc] hover:bg-white/10"
        )}
    >
        {Icon && <Icon className="size-3.5 shrink-0" />}
        <span className="truncate">{label}</span>
    </div>
);

const GroupLabel = ({ children }: { children: string }) => (
    <p className="mx-4 mb-1 mt-4 text-xs text-white/70">{children}</p>
);

type SentMessage = { id: number; text: string; time: string };

export const ChatDemo = () => {
    const [draft, setDraft] = useState("");
    const [sent, setSent] = useState<SentMessage[]>([]);
    // How many scripted messages have appeared, and who is "typing" right now.
    const [shown, setShown] = useState(0);
    const [typing, setTyping] = useState<string | null>(null);
    const logRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setShown(3);
            return;
        }
        const timers: ReturnType<typeof setTimeout>[] = [];
        const at = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));
        at(400, () => setShown(1));
        at(1150, () => setTyping("Omar"));
        at(2400, () => {
            setTyping(null);
            setShown(2);
        });
        at(2950, () => setTyping("Sara"));
        at(4300, () => {
            setTyping(null);
            setShown(3);
        });
        return () => timers.forEach((t) => clearTimeout(t));
    }, []);

    useEffect(() => {
        const el = logRef.current;
        if (el) el.scrollTop = el.scrollHeight;
    }, [shown, typing, sent.length]);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const text = draft.trim();
        if (!text) return;

        setSent((current) => [
            ...current.slice(-5),
            {
                id: Date.now(),
                text: text.slice(0, 280),
                time: new Date().toLocaleTimeString([], {
                    hour: "numeric",
                    minute: "2-digit",
                }),
            },
        ]);
        setDraft("");
    };

    return (
        <div className="w-full text-left">
            <div className="flex h-[480px] overflow-hidden bg-white text-[#0e1730]">
                <aside
                    className="hidden w-[220px] shrink-0 flex-col bg-[#074799] py-3 sm:flex"
                    aria-hidden="true"
                >
                    <div className="mx-4 mb-3 flex items-center justify-between text-sm font-semibold text-white">
                        Northwind
                        <ChevronDown className="size-4" />
                    </div>
                    <NavItem icon={MessageSquareText} label="Threads" />
                    <NavItem icon={SendHorizonal} label="Drafts & Sent" />
                    <GroupLabel>Channels</GroupLabel>
                    <NavItem icon={Hash} label="general" />
                    <NavItem icon={Hash} label="launch-plans" active />
                    <NavItem icon={Hash} label="design-review" />
                    <GroupLabel>Direct messages</GroupLabel>
                    <div className="mx-2 flex h-7 items-center gap-x-2 px-2 text-[13px] text-[#f9edffcc]">
                        <Avatar name="Sara" color={SARA} size="size-4 text-[10px]" /> Sara
                    </div>
                    <div className="mx-2 flex h-7 items-center gap-x-2 px-2 text-[13px] text-[#f9edffcc]">
                        <Avatar name="Omar" color={OMAR} size="size-4 text-[10px]" /> Omar
                    </div>
                </aside>

                <section className="flex min-w-0 flex-1 flex-col" aria-label="Demo conversation">
                    <header className="flex h-11 shrink-0 items-center gap-x-1 border-b px-4 text-sm font-semibold">
                        <Hash className="size-4 text-slate-500" />
                        launch-plans
                    </header>

                    <div
                        ref={logRef}
                        role="log"
                        aria-live="polite"
                        className={cn(
                            styles.scrollbar,
                            "flex-1 space-y-4 overflow-y-auto px-4 py-4"
                        )}
                    >
                        {shown >= 1 && (
                            <div className={cn(styles.msg, styles.now, "flex gap-x-3")}>
                                <Avatar name="Sara" color={SARA} />
                                <div className="min-w-0">
                                    <p className="text-sm">
                                        <span className="font-bold">Sara</span>{" "}
                                        <span className="text-xs text-slate-500">9:12 AM</span>
                                    </p>
                                    <p className="text-sm leading-relaxed">
                                        Release notes are drafted. Can someone read them before 4?
                                    </p>
                                </div>
                            </div>
                        )}

                        {shown >= 2 && (
                            <div className={cn(styles.msg, styles.now, "flex gap-x-3")}>
                                <Avatar name="Omar" color={OMAR} />
                                <div className="min-w-0">
                                    <p className="text-sm">
                                        <span className="font-bold">Omar</span>{" "}
                                        <span className="text-xs text-slate-500">9:14 AM</span>
                                    </p>
                                    <p className="text-sm leading-relaxed">
                                        On it. I left a few edits in the thread.
                                    </p>
                                    <div className="mt-1.5 flex items-center gap-x-2 text-xs text-[#074799]">
                                        <span className="flex -space-x-1.5" aria-hidden="true">
                                            <Avatar name="Sara" color={SARA} size="size-5 text-[10px] ring-2 ring-white" />
                                            <Avatar name="Omar" color={OMAR} size="size-5 text-[10px] ring-2 ring-white" />
                                        </span>
                                        <span className="font-semibold">3 replies</span>
                                        <span className="text-slate-500">Last reply 2 minutes ago</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {shown >= 3 && (
                            <div className={cn(styles.msg, styles.now, "flex gap-x-3")}>
                                <Avatar name="Sara" color={SARA} />
                                <div className="min-w-0">
                                    <p className="text-sm">
                                        <span className="font-bold">Sara</span>{" "}
                                        <span className="text-xs text-slate-500">9:20 AM</span>
                                    </p>
                                    <p className="text-sm leading-relaxed">
                                        <span className="rounded bg-[#ffe27a] px-1 text-[#4a3b00]">
                                            @Omar
                                        </span>{" "}
                                        thanks, I&apos;ll merge after lunch.
                                    </p>
                                    <div className={cn(styles.msg, styles.now, "mt-1.5")}>
                                        <ReactionPills
                                            initial={[
                                                { emoji: "👍", label: "Thumbs up", count: 2 },
                                                { emoji: "🎉", label: "Celebrate", count: 1 },
                                            ]}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {typing && (
                            <div className={cn(styles.msg, styles.now, "flex gap-x-3")}>
                                <span
                                    className="flex size-9 shrink-0 items-center justify-center gap-1 rounded-md bg-slate-100"
                                    aria-hidden="true"
                                >
                                    <span className={styles.typingDot} />
                                    <span className={styles.typingDot} />
                                    <span className={styles.typingDot} />
                                </span>
                                <p className="flex items-center text-sm text-slate-500">
                                    <span className="font-semibold text-[#0e1730]">{typing}</span>
                                    &nbsp;is typing
                                </p>
                            </div>
                        )}

                        {sent.map((message) => (
                            <div key={message.id} className={cn(styles.msg, styles.now, "flex gap-x-3")}>
                                <Avatar name="You" color={YOU} />
                                <div className="min-w-0">
                                    <p className="text-sm">
                                        <span className="font-bold">You</span>{" "}
                                        <span className="text-xs text-slate-500">{message.time}</span>
                                    </p>
                                    <p className="break-words text-sm leading-relaxed">{message.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <form onSubmit={handleSubmit} className="shrink-0 px-4 pb-4">
                        <div className="flex items-center rounded-md border border-slate-300 transition focus-within:border-[#074799] focus-within:shadow-sm">
                            <input
                                value={draft}
                                onChange={(event) => setDraft(event.target.value)}
                                maxLength={280}
                                aria-label="Message # launch-plans"
                                placeholder="Message # launch-plans"
                                className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm outline-none placeholder:text-slate-500"
                            />
                            <button
                                type="submit"
                                disabled={!draft.trim()}
                                aria-label="Send message"
                                className={cn(
                                    "mr-1.5 flex size-8 items-center justify-center rounded transition",
                                    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500",
                                    draft.trim()
                                        ? "bg-[#007a5a] text-white hover:bg-[#007a5a]/85"
                                        : "text-slate-400"
                                )}
                            >
                                <MdSend className="size-4" />
                            </button>
                        </div>
                    </form>
                </section>
            </div>
        </div>
    );
};