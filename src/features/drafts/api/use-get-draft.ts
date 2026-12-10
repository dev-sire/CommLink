import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { DraftLocation } from "./use-draft-mutations";

// `data` is undefined while loading, null when there is no draft.
export const useGetDraft = (location: DraftLocation) => {
    const data = useQuery(api.drafts.getByLocation, location);
    return { data, isLoading: data === undefined };
};
