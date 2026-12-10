import dynamic from "next/dynamic";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { FileText, Loader, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { useWorkspaceId } from "@/hooks/use-workspace-id";
import { useConfirm } from "@/hooks/use-confirm";
import { Id } from "../../../../convex/_generated/dataModel";
import { useGetDrafts } from "../api/use-get-drafts";
import { useRemoveDraft } from "../api/use-draft-mutations";
import { LocationLabel, locationHref } from "./location-label";
import { EmptyState } from "./empty-state";

const Renderer = dynamic(() => import("@/components/renderer"), { ssr: false });

export const DraftsList = () => {
    const workspaceId = useWorkspaceId();
    const { data: drafts, isLoading } = useGetDrafts({ workspaceId });
    const removeDraft = useRemoveDraft();
    const [ConfirmDialog, confirm] = useConfirm(
        "Delete draft?",
        "This draft will be permanently deleted."
    );

    const handleDelete = async (id: Id<"drafts">) => {
        const ok = await confirm();
        if (!ok) return;

        try {
            await removeDraft(id);
            toast.success("Draft deleted");
        } catch {
            toast.error("Failed to delete draft");
        }
    };

    if (isLoading) {
        return (
            <div className="flex flex-1 items-center justify-center">
                <Loader className="size-5 animate-spin text-muted-foreground" />
            </div>
        );
    }

    if (!drafts || drafts.length === 0) {
        return (
            <EmptyState
                icon={FileText}
                title="No drafts"
                description="Start typing in a channel or direct message and your unsent text will be saved here automatically."
            />
        );
    }

    return (
        <>
            <ConfirmDialog />
            <ul className="flex flex-col gap-y-2 p-4 overflow-y-auto">
                {drafts.map((draft) => (
                    <li key={draft._id} className="group relative rounded-lg border bg-white hover:bg-slate-50 transition">
                        <Link
                            href={locationHref(workspaceId, draft.location)}
                            className="block p-4 pr-14"
                        >
                            <div className="flex items-center justify-between gap-x-2 mb-1">
                                <LocationLabel location={draft.location} />
                                <span className="text-xs text-muted-foreground shrink-0">
                                    {formatDistanceToNow(draft.updatedAt, { addSuffix: true })}
                                </span>
                            </div>
                            <div className="max-h-24 overflow-hidden text-sm">
                                <Renderer value={draft.body} />
                            </div>
                        </Link>
                        <button
                            onClick={() => handleDelete(draft._id)}
                            aria-label="Delete draft"
                            className="absolute bottom-3 right-3 rounded-md p-1.5 text-muted-foreground opacity-0 transition hover:bg-rose-50 hover:text-rose-600 focus:opacity-100 group-hover:opacity-100"
                        >
                            <Trash2 className="size-4" />
                        </button>
                    </li>
                ))}
            </ul>
        </>
    );
};
