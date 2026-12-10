import { useCallback } from "react";
import { useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { Id } from "../../../../convex/_generated/dataModel";

export type DraftLocation = {
    workspaceId: Id<"workspaces">;
    channelId?: Id<"channels">;
    conversationId?: Id<"conversations">;
};

// Autosave is best-effort: failures are swallowed so typing is never interrupted.
export const useSaveDraft = () => {
    const mutation = useMutation(api.drafts.save);
    return useCallback(
        async (values: DraftLocation & { body: string }) => {
            try { await mutation(values); } catch { /* ignore */ }
        },
        [mutation]
    );
};

export const useDiscardDraft = () => {
    const mutation = useMutation(api.drafts.discard);
    return useCallback(
        async (values: DraftLocation) => {
            try { await mutation(values); } catch { /* ignore */ }
        },
        [mutation]
    );
};

export const useRemoveDraft = () => {
    const mutation = useMutation(api.drafts.remove);
    return useCallback((id: Id<"drafts">) => mutation({ id }), [mutation]);
};
