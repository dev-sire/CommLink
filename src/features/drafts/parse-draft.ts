import { Op } from "quill/core";

// Turns a stored draft body (Quill delta JSON) into ops for the editor.
export const parseDraftBody = (body: string | undefined | null): Op[] | undefined => {
    if (!body) return undefined;
    try {
        const ops = JSON.parse(body).ops;
        return Array.isArray(ops) ? ops : undefined;
    } catch {
        return undefined;
    }
};
