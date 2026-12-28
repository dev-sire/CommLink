import { ReactNode } from "react";
import {
    Bold,
    FileText,
    Hash,
    ImageIcon,
    Italic,
    Link2,
    List,
    ListOrdered,
    MessageCircle,
    MessagesSquare,
    Smile,
    Strikethrough,
    Trash2,
} from "lucide-react";

import { cn } from "@/lib/utils";
import styles from "./landing.module.css";
import { ReactionPills } from "./reaction-pills";
import { Reveal } from "./reveal";

const Row = ({
    index,
    icon: Icon,
    title,
    preview,
    children,
}: {
    index: string;
    icon: typeof Hash;
    title: string;
    preview: ReactNode;
    children: ReactNode;
}) => (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#d3dcef] bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#074799]/40 hover:shadow-[0_24px_50px_-24px_rgba(7,71,153,0.35)]">
        {/* Accent line that sweeps in on hover */}
        <span
            className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#36c5f0] via-[#2eb67d] to-[#ecb22e] transition-transform duration-500 group-hover:scale-x-100"
            aria-hidden="true"
        />
        <span
            className={cn(styles.mono, "absolute right-5 top-5 text-xs text-[#9aa9cc]")}
            aria-hidden="true"
        >
            {index}
        </span>
        <span className="mb-3 flex size-10 items-center justify-center rounded-lg bg-[#eef3fb] text-[#074799] transition-colors duration-300 group-hover:bg-[#074799] group-hover:text-white">
            <Icon className="size-5" />
        </span>
        <h3 className={`${styles.display} text-xl font-semibold`}>{title}</h3>
        <p className="mb-6 mt-2 leading-relaxed text-[#3b4766]">{children}</p>
        <div className="mt-auto rounded-lg bg-[#eef3fb] p-3 transition-colors duration-300 group-hover:bg-[#e4ecfa]">
            <div className="rounded-md bg-white p-3 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                {preview}
            </div>
        </div>
    </article>
);

const Tile = ({ name, color }: { name: string; color: string }) => (
    <span
        className="flex size-8 shrink-0 items-center justify-center rounded-md text-sm font-semibold text-white"
        style={{ background: color }}
        aria-hidden="true"
    >
        {name.charAt(0)}
    </span>
);

const ChannelsPreview = () => (
    <div className="rounded-md bg-[#074799] py-2" aria-hidden="true">
        {["general", "launch-plans", "design-review"].map((name) => (
            <div
                key={name}
                className={
                    name === "launch-plans"
                        ? "mx-2 flex h-7 items-center gap-x-1.5 rounded-md bg-white/90 px-2 text-[13px] font-semibold text-[#074799]"
                        : "mx-2 flex h-7 items-center gap-x-1.5 px-2 text-[13px] text-[#f9edffcc]"
                }
            >
                <Hash className="size-3.5" />
                {name}
            </div>
        ))}
    </div>
);

const DirectPreview = () => (
    <div className="space-y-3" aria-hidden="true">
        <div className="flex items-center gap-x-2 text-sm font-semibold">
            <Tile name="Sara" color="#0f766e" />
            Sara Khan
        </div>
        <p className="rounded-md bg-slate-100 px-3 py-2 text-sm text-slate-800">
            Got a minute to look at the pricing page before the call?
        </p>
    </div>
);

const ThreadPreview = () => (
    <div className="flex gap-x-3" aria-hidden="true">
        <Tile name="Omar" color="#b45309" />
        <div className="min-w-0">
            <p className="text-sm leading-relaxed">Which of these should we ship first?</p>
            <div className="mt-2 flex items-center gap-x-2 text-xs text-[#074799]">
                <span className="flex -space-x-1.5">
                    <span className="size-5 rounded-md bg-[#0f766e] ring-2 ring-white" />
                    <span className="size-5 rounded-md bg-[#074799] ring-2 ring-white" />
                    <span className="size-5 rounded-md bg-[#b45309] ring-2 ring-white" />
                </span>
                <span className="font-semibold">3 replies</span>
                <span className="text-slate-500">Last reply 2 minutes ago</span>
            </div>
        </div>
    </div>
);

const DraftsPreview = () => (
    <div className="text-sm" aria-hidden="true">
        <div className="mb-3 flex gap-x-4 border-b">
            <span className="border-b-2 border-[#074799] pb-1.5 font-semibold text-[#074799]">Drafts</span>
            <span className="pb-1.5 text-slate-500">Sent</span>
        </div>
        <div className="flex items-start justify-between gap-x-3 rounded-md border p-3">
            <div className="min-w-0">
                <p className="flex items-center gap-x-1 font-semibold">
                    <Hash className="size-3.5 text-slate-500" />
                    launch-plans
                </p>
                <p className="mt-0.5 truncate text-slate-700">Can someone read the release notes before</p>
            </div>
            <Trash2 className="mt-0.5 size-4 shrink-0 text-slate-400" />
        </div>
    </div>
);

const RichTextPreview = () => (
    <div className="overflow-hidden rounded-md border" aria-hidden="true">
        <div className="flex items-center gap-x-2.5 bg-[#f8f8f8] px-3 py-1.5 text-slate-600">
            <Bold className="size-3.5" />
            <Italic className="size-3.5" />
            <Strikethrough className="size-3.5" />
            <Link2 className="size-3.5" />
            <List className="size-3.5" />
            <ListOrdered className="size-3.5" />
        </div>
        <div className="space-y-2 px-3 py-2.5 text-sm">
            <p>
                <strong>Ship</strong> it <em>today</em>, <s>tomorrow</s>.{" "}
                <span className="text-[#074799] underline">Release checklist</span>
            </p>
            <span className="inline-flex items-center gap-x-1 rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">
                <ImageIcon className="size-3.5" />
                mockup.png
            </span>
        </div>
    </div>
);

export const FeatureRows = () => (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <Reveal className="h-full" delay={0}>
            <Row index="01" icon={Hash} title="Channels" preview={<ChannelsPreview />}>
                Give every topic its own channel, from #general to #launch-plans. Admins create the channels, and
                everyone in the workspace can read along and post.
            </Row>
        </Reveal>
        <Reveal className="h-full" delay={0.06}>
            <Row index="02" icon={MessageCircle} title="Direct messages" preview={<DirectPreview />}>
                When a channel isn&apos;t the right place, message a teammate one to one. Every conversation keeps
                its own history.
            </Row>
        </Reveal>
        <Reveal className="h-full" delay={0.12}>
            <Row index="03" icon={MessagesSquare} title="Threads" preview={<ThreadPreview />}>
                Reply to any message in a thread so side discussions stay out of the main channel. The thread
                opens next to the conversation, so you never lose your place.
            </Row>
        </Reveal>
        <Reveal className="h-full" delay={0}>
            <Row index="04" icon={Smile} title="Reactions" preview={<ReactionPills
                initial={[
                    { emoji: "👍", label: "Thumbs up", count: 3 },
                    { emoji: "👀", label: "Eyes", count: 2 },
                    { emoji: "🚀", label: "Rocket", count: 1 },
                ]}
            />}>
                Answer with an emoji instead of another message. Tap a reaction you&apos;ve added to take it back.
            </Row>
        </Reveal>
        <Reveal className="h-full" delay={0.06}>
            <Row index="05" icon={FileText} title="Drafts and sent" preview={<DraftsPreview />}>
                Whatever you start typing is saved as a draft in that channel or conversation, on every device you
                sign in from. Drafts &amp; Sent lists what you haven&apos;t sent yet and everything you have.
            </Row>
        </Reveal>
        <Reveal className="h-full" delay={0.12}>
            <Row index="06" icon={ImageIcon} title="Rich text and images" preview={<RichTextPreview />}>
                Format messages with bold, italic, strikethrough, links and lists. Add emoji, or attach an image.
            </Row>
        </Reveal>
    </div>
);