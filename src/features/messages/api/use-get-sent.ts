import { usePaginatedQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { Id } from "../../../../convex/_generated/dataModel";

const BATCH_SIZE = 20;

export const useGetSent = ({ workspaceId }: { workspaceId: Id<"workspaces"> }) => {
    const { results, status, loadMore } = usePaginatedQuery(
        api.messages.getSent,
        { workspaceId },
        { initialNumItems: BATCH_SIZE },
    );

    return { results, status, loadMore: () => loadMore(BATCH_SIZE) };
};
