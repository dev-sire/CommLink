import { HashIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type Location =
    | { type: "channel"; name: string; channelId: string }
    | { type: "dm"; name: string; image?: string; memberId: string };

export const locationHref = (workspaceId: string, location: Location) =>
    location.type === "channel"
        ? `/workspace/${workspaceId}/channel/${location.channelId}`
        : `/workspace/${workspaceId}/member/${location.memberId}`;

export const LocationLabel = ({ location }: { location: Location }) => {
    if (location.type === "channel") {
        return (
            <span className="flex items-center gap-x-1.5 text-sm font-semibold">
                <HashIcon className="size-4 text-muted-foreground" />
                {location.name}
            </span>
        );
    }

    return (
        <span className="flex items-center gap-x-2 text-sm font-semibold">
            <Avatar className="size-5 rounded-md">
                <AvatarImage src={location.image} />
                <AvatarFallback className="rounded-md bg-sky-500 text-white text-xs">
                    {location.name.charAt(0).toUpperCase()}
                </AvatarFallback>
            </Avatar>
            {location.name}
        </span>
    );
};
