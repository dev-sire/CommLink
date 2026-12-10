import { QueryCtx } from "./_generated/server";
import { Id } from "./_generated/dataModel";

/**
 * Describes where a message/draft lives (a channel or a 1:1 conversation)
 * from the point of view of the current member. Returns null when the
 * channel or conversation no longer exists.
 */
export const describeLocation = async (
    ctx: QueryCtx,
    currentMemberId: Id<"members">,
    location: {
        channelId?: Id<"channels">;
        conversationId?: Id<"conversations">;
    },
) => {
    if (location.channelId) {
        const channel = await ctx.db.get(location.channelId);
        if (!channel) return null;
        return { type: "channel" as const, name: channel.name, channelId: channel._id };
    }

    if (location.conversationId) {
        const conversation = await ctx.db.get(location.conversationId);
        if (!conversation) return null;

        const otherMemberId =
            conversation.memberOneId === currentMemberId
                ? conversation.memberTwoId
                : conversation.memberOneId;

        const otherMember = await ctx.db.get(otherMemberId);
        const user = otherMember ? await ctx.db.get(otherMember.userId) : null;
        if (!otherMember || !user) return null;

        return {
            type: "dm" as const,
            name: user.name ?? "Member",
            image: user.image,
            memberId: otherMember._id,
        };
    }

    return null;
};
