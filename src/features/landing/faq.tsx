"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { cn } from "@/lib/utils";
import styles from "./landing.module.css";

export const FaqList = ({ faqs }: { faqs: [string, string][] }) => {
    const [open, setOpen] = useState<number | null>(null);

    return (
        <div className="border-t border-[#d3dcef]">
            {faqs.map(([q, a], i) => {
                const isOpen = open === i;
                return (
                    <div
                        key={q}
                        className={cn(styles.faqItem, "border-b border-[#d3dcef]")}
                        data-open={isOpen}
                    >
                        <button
                            type="button"
                            onClick={() => setOpen(isOpen ? null : i)}
                            aria-expanded={isOpen}
                            className={cn(
                                styles.faqBtn,
                                "flex w-full items-center justify-between gap-4 py-5 text-left",
                                "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#074799]"
                            )}
                        >
                            <span
                                className={cn(
                                    styles.faqQ,
                                    "text-lg font-semibold transition-colors duration-300"
                                )}
                            >
                                {q}
                            </span>
                            <span
                                className={cn(
                                    styles.faqIcon,
                                    "flex size-7 shrink-0 items-center justify-center rounded-full border border-[#c4d0ea] text-[#074799]"
                                )}
                                aria-hidden="true"
                            >
                                <Plus className="size-4" />
                            </span>
                        </button>
                        <div className={styles.faqBody}>
                            <div>
                                <p className="pb-5 pr-10 leading-relaxed text-[#3b4766]">{a}</p>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};