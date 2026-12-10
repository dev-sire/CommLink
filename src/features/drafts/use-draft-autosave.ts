import { useCallback, useEffect, useRef } from "react";
import { DraftLocation, useDiscardDraft, useSaveDraft } from "./api/use-draft-mutations";

const DEBOUNCE_MS = 800;

/**
 * Debounced draft autosave for one location (channel or conversation).
 * Pending changes are flushed on unmount so navigating away never loses text.
 */
export const useDraftAutosave = (location: DraftLocation) => {
    const save = useSaveDraft();
    const discard = useDiscardDraft();

    const locationRef = useRef(location);
    locationRef.current = location;

    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const pending = useRef<string | null>(null); // "" = delete the draft

    const clearTimer = () => {
        if (timer.current) clearTimeout(timer.current);
        timer.current = null;
    };

    const flush = useCallback(() => {
        clearTimer();
        if (pending.current === null) return;

        const body = pending.current;
        pending.current = null;

        if (body === "") void discard(locationRef.current);
        else void save({ ...locationRef.current, body });
    }, [save, discard]);

    const onChange = useCallback((body: string, isEmpty: boolean) => {
        pending.current = isEmpty ? "" : body;
        clearTimer();
        timer.current = setTimeout(flush, DEBOUNCE_MS);
    }, [flush]);

    // Call right before sending so a late autosave can't resurrect the draft.
    const cancel = useCallback(() => {
        clearTimer();
        pending.current = null;
    }, []);

    const clear = useCallback(() => {
        cancel();
        return discard(locationRef.current);
    }, [cancel, discard]);

    useEffect(() => flush, [flush]);

    return { onChange, cancel, clear };
};
