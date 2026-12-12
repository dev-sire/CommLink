"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type Reaction = { emoji: string; label: string; count: number; mine?: boolean };

interface ReactionPillsProps {
    initial: Reaction[];
}

export const ReactionPills = ({ initial }: ReactionPillsProps) => {
    const [items, setItems] = useState(initial);

    const toggle = (index: number) => {
        setItems((current) =>
            current.map((reaction, i) =>
                i === index
                    ? {
                          ...reaction,
                          mine: !reaction.mine,
                          count: reaction.count + (reaction.mine ? -1 : 1),
                      }
                    : reaction
            )
        );
    };

    return (
        <div className="flex flex-wrap gap-1.5">
            {items.map((reaction, i) => (
                <button
                    key={reaction.label}
                    type="button"
                    onClick={() => toggle(i)}
                    aria-pressed={!!reaction.mine}
                    aria-label={`${reaction.label}, ${reaction.count}`}
                    className={cn(
                        "flex h-7 items-center gap-x-1 rounded-full border px-2.5 text-xs transition",
                        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500",
                        reaction.mine
                            ? "border-[#074799] bg-[#e3ecfb] text-[#074799]"
                            : "border-transparent bg-slate-200/60 text-slate-800 hover:border-slate-500"
                    )}
                >
                    <span aria-hidden="true">{reaction.emoji}</span>
                    <span className="font-semibold tabular-nums">{reaction.count}</span>
                </button>
            ))}
        </div>
    );
};
