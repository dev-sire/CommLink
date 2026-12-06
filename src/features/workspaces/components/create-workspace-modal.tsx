import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader, Sparkles } from "lucide-react";
import { toast } from "sonner";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCreateWorkspaceModal } from "../store/use-create-workspace-modal";
import { useCreateWorkspace } from "../api/use-create-workspace";

const MIN_LENGTH = 3;
const MAX_LENGTH = 40;
const SUGGESTIONS = ["Work", "Personal", "Study group", "Side project"];

export const CreateWorkspaceModal = () => {
    const router = useRouter();
    const [open, setOpen] = useCreateWorkspaceModal();
    const [name, setName] = useState("");
    const { mutate, isPending } = useCreateWorkspace();

    const trimmed = name.trim();
    const isValid = trimmed.length >= MIN_LENGTH && trimmed.length <= MAX_LENGTH;

    const handleOpenChange = (next: boolean) => {
        // Don't allow dismissing mid-request.
        if (isPending) return;
        setOpen(next);
        if (!next) setName("");
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!isValid || isPending) return;

        mutate({ name: trimmed }, {
            onSuccess(id) {
                toast.success("Workspace created!");
                setOpen(false);
                setName("");
                router.push(`/workspace/${id}`);
            },
            onError(error) {
                toast.error(
                    error.message.includes("Unauthorized")
                        ? "Your session has expired. Please sign in again."
                        : "Couldn't create the workspace. Please try again."
                );
            },
        });
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent className="max-w-md gap-0 overflow-hidden p-0">
                <div className="flex items-center gap-4 bg-[#001a6e] px-6 py-5 text-white">
                    <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-white/15 text-2xl font-bold">
                        {trimmed ? trimmed.charAt(0).toUpperCase() : <Sparkles className="size-6" />}
                    </div>
                    <DialogHeader className="space-y-1 text-left">
                        <DialogTitle className="truncate text-lg">
                            {trimmed || "Create a workspace"}
                        </DialogTitle>
                        <DialogDescription className="text-white/70">
                            A shared space for your team&apos;s channels and conversations.
                        </DialogDescription>
                    </DialogHeader>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 p-6">
                    <div className="space-y-2">
                        <label htmlFor="workspace-name" className="text-sm font-medium">
                            Workspace name
                        </label>
                        <Input
                            id="workspace-name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            disabled={isPending}
                            maxLength={MAX_LENGTH}
                            autoFocus
                            autoComplete="off"
                            placeholder="e.g. Acme Inc, Study Group"
                        />
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>
                                {trimmed.length > 0 && trimmed.length < MIN_LENGTH
                                    ? `At least ${MIN_LENGTH} characters`
                                    : "You can rename it later"}
                            </span>
                            <span>{name.length}/{MAX_LENGTH}</span>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {SUGGESTIONS.map((s) => (
                            <button
                                key={s}
                                type="button"
                                disabled={isPending}
                                onClick={() => setName(s)}
                                className="rounded-full border px-3 py-1 text-xs text-muted-foreground transition hover:bg-accent hover:text-accent-foreground disabled:opacity-50"
                            >
                                {s}
                            </button>
                        ))}
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                        <Button
                            type="button"
                            variant="ghost"
                            disabled={isPending}
                            onClick={() => handleOpenChange(false)}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={!isValid || isPending}>
                            {isPending && <Loader className="mr-2 size-4 animate-spin" />}
                            Create workspace
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};
