import dynamic from "next/dynamic";
import Link from "next/link";
import { format, formatDistanceToNow, isToday, isYesterday } from "date-fns";
import { CornerDownRight, ImageIcon, Loader, SendHorizonal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useWorkspaceId } from "@/hooks/use-workspace-id";
import { useGetSent } from "@/features/messages/api/use-get-sent";
import { LocationLabel, locationHref } from "./location-label";
import { EmptyState } from "./empty-state";

const Renderer = dynamic(() => import("@/components/renderer"), { ssr: false });

const formatSentTime = (time: number) => {
    const date = new Date(time);
    if (isToday(date)) return formatDistanceToNow(date, { addSuffix: true });
    if (isYesterday(date)) return `Yesterday at ${format(date, "h:mm a")}`;
    return format(date, "MMM d, yyyy 'at' h:mm a");
};

export const SentList = () => {
    const workspaceId = useWorkspaceId();
    const { results, status, loadMore } = useGetSent({ workspaceId });

    if (status === "LoadingFirstPage") {
        return (
            <div className="flex flex-1 items-center justify-center">
                <Loader className="size-5 animate-spin text-muted-foreground" />
            </div>
        );
    }

    if (results.length === 0) {
        return (
            <EmptyState
                icon={SendHorizonal}
                title="Nothing sent yet"
                description="Messages you send in channels and direct messages will show up here."
            />
        );
    }

    return (
        <ul className="flex flex-col gap-y-2 p-4 overflow-y-auto">
            {results.map((message) => (
                <li key={message._id} className="rounded-lg border bg-white hover:bg-slate-50 transition">
                    <Link href={locationHref(workspaceId, message.location)} className="block p-4">
                        <div className="flex items-center justify-between gap-x-2 mb-1">
                            <div className="flex items-center gap-x-2 min-w-0">
                                <LocationLabel location={message.location} />
                                {message.isReply && (
                                    <span className="flex items-center gap-x-1 text-xs text-muted-foreground">
                                        <CornerDownRight className="size-3" />
                                        thread reply
                                    </span>
                                )}
                            </div>
                            <span className="text-xs text-muted-foreground shrink-0">
                                {formatSentTime(message._creationTime)}
                            </span>
                        </div>
                        <div className="max-h-24 overflow-hidden text-sm">
                            <Renderer value={message.body} />
                        </div>
                        {message.image && (
                            <span className="mt-1 flex items-center gap-x-1 text-xs text-muted-foreground">
                                <ImageIcon className="size-3.5" />
                                Image attached
                            </span>
                        )}
                    </Link>
                </li>
            ))}
            {status === "CanLoadMore" && (
                <Button variant="outline" className="self-center" onClick={loadMore}>
                    Load more
                </Button>
            )}
            {status === "LoadingMore" && (
                <Loader className="size-4 animate-spin self-center text-muted-foreground" />
            )}
        </ul>
    );
};
