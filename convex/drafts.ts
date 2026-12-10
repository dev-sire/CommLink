import { v } from "convex/values";
import { mutation, query, QueryCtx } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";
import { Id } from "./_generated/dataModel";
import { describeLocation } from "./helpers";

const getMember = (ctx: QueryCtx, workspaceId: Id<"workspaces">, userId: Id<"users">) =>
    ctx.db
        .query("members")
        .withIndex("by_workspace_id_user_id", (q) =>
            q.eq("workspaceId", workspaceId).eq("userId", userId)
        )
        .unique();

// A Quill delta serialised as JSON; "empty" means only whitespace text.
const isBodyEmpty = (body: string) => {
    try {
        const ops: { insert?: unknown }[] = JSON.parse(body).ops ?? [];
        return ops.every((op) => typeof op.insert === "string" && op.insert.trim().length === 0);
    } catch {
        return body.trim().length === 0;
    }
};

const findDraft = (
    ctx: QueryCtx,
    memberId: Id<"members">,
    location: { channelId?: Id<"channels">; conversationId?: Id<"conversations"> },
) => {
    if (location.channelId) {
        return ctx.db
            .query("drafts")
            .withIndex("by_member_id_channel_id", (q) =>
                q.eq("memberId", memberId).eq("channelId", location.channelId)
            )
            .first();
    }
    if (location.conversationId) {
        return ctx.db
            .query("drafts")
            .withIndex("by_member_id_conversation_id", (q) =>
                q.eq("memberId", memberId).eq("conversationId", location.conversationId)
            )
            .first();
    }
    return Promise.resolve(null);
};

const locationArgs = {
    workspaceId: v.id("workspaces"),
    channelId: v.optional(v.id("channels")),
    conversationId: v.optional(v.id("conversations")),
};

export const getByLocation = query({
    args: locationArgs,
    handler: async (ctx, args) => {
        const userId = await getAuthUserId(ctx);
        if (!userId) return null;

        const member = await getMember(ctx, args.workspaceId, userId);
        if (!member) return null;

        return await findDraft(ctx, member._id, args);
    },
});

export const list = query({
    args: { workspaceId: v.id("workspaces") },
    handler: async (ctx, args) => {
        const userId = await getAuthUserId(ctx);
        if (!userId) return [];

        const member = await getMember(ctx, args.workspaceId, userId);
        if (!member) return [];

        const drafts = await ctx.db
            .query("drafts")
            .withIndex("by_member_id", (q) => q.eq("memberId", member._id))
            .collect();

        const withLocation = await Promise.all(
            drafts.map(async (draft) => {
                const location = await describeLocation(ctx, member._id, draft);
                return location ? { ...draft, location } : null;
            })
        );

        return withLocation
            .filter((d): d is NonNullable<typeof d> => d !== null)
            .sort((a, b) => b.updatedAt - a.updatedAt);
    },
});

// Creates, updates, or (when the body is empty) deletes the draft for a location.
export const save = mutation({
    args: { ...locationArgs, body: v.string() },
    handler: async (ctx, args) => {
        const userId = await getAuthUserId(ctx);
        if (!userId) throw new Error("Unauthorized");

        const member = await getMember(ctx, args.workspaceId, userId);
        if (!member) throw new Error("Unauthorized");

        if (!args.channelId === !args.conversationId) {
            throw new Error("A draft needs either a channel or a conversation");
        }

        const existing = await findDraft(ctx, member._id, args);

        if (isBodyEmpty(args.body)) {
            if (existing) await ctx.db.delete(existing._id);
            return null;
        }

        if (existing) {
            await ctx.db.patch(existing._id, { body: args.body, updatedAt: Date.now() });
            return existing._id;
        }

        return await ctx.db.insert("drafts", {
            workspaceId: args.workspaceId,
            memberId: member._id,
            channelId: args.channelId,
            conversationId: args.conversationId,
            body: args.body,
            updatedAt: Date.now(),
        });
    },
});

// Removes the draft for a location (used after the message is sent).
export const discard = mutation({
    args: locationArgs,
    handler: async (ctx, args) => {
        const userId = await getAuthUserId(ctx);
        if (!userId) throw new Error("Unauthorized");

        const member = await getMember(ctx, args.workspaceId, userId);
        if (!member) throw new Error("Unauthorized");

        const existing = await findDraft(ctx, member._id, args);
        if (existing) await ctx.db.delete(existing._id);
        return null;
    },
});

export const remove = mutation({
    args: { id: v.id("drafts") },
    handler: async (ctx, args) => {
        const userId = await getAuthUserId(ctx);
        if (!userId) throw new Error("Unauthorized");

        const draft = await ctx.db.get(args.id);
        if (!draft) return null;

        const member = await getMember(ctx, draft.workspaceId, userId);
        if (!member || member._id !== draft.memberId) throw new Error("Unauthorized");

        await ctx.db.delete(args.id);
        return args.id;
    },
});
