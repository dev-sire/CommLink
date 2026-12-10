'use client'

import { useState } from "react";

import { cn } from "@/lib/utils";
import { DraftsList } from "@/features/drafts/components/drafts-list";
import { SentList } from "@/features/drafts/components/sent-list";

const TABS = [
    { id: "drafts", label: "Drafts" },
    { id: "sent", label: "Sent" },
] as const;

type Tab = (typeof TABS)[number]["id"];

const DraftsPage = () => {
    const [tab, setTab] = useState<Tab>("drafts");

    return (
        <div className="flex flex-col h-full">
            <div className="border-b bg-white px-4 pt-3">
                <h1 className="text-lg font-bold">Drafts &amp; Sent</h1>
                <div className="mt-2 flex gap-x-4" role="tablist">
                    {TABS.map((t) => (
                        <button
                            key={t.id}
                            role="tab"
                            aria-selected={tab === t.id}
                            onClick={() => setTab(t.id)}
                            className={cn(
                                "border-b-2 pb-2 text-sm transition",
                                tab === t.id
                                    ? "border-[#074799] font-semibold text-[#074799]"
                                    : "border-transparent text-muted-foreground hover:text-foreground"
                            )}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>
            </div>
            <div className="flex flex-1 flex-col overflow-y-auto bg-slate-50">
                {tab === "drafts" ? <DraftsList /> : <SentList />}
            </div>
        </div>
    );
};

export default DraftsPage;
