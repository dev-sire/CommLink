import { useCreateMessage } from "@/features/messages/api/use-create-message";
import { useGenerateUploadUrl } from "@/features/upload/api/use-generate-upload-url";
import { useGetDraft } from "@/features/drafts/api/use-get-draft";
import { useDraftAutosave } from "@/features/drafts/use-draft-autosave";
import { parseDraftBody } from "@/features/drafts/parse-draft";
import { useWorkspaceId } from "@/hooks/use-workspace-id";
import dynamic from "next/dynamic";
import Quill from "quill";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Id } from "../../../../../../convex/_generated/dataModel";
const Editor = dynamic(() => import("@/components/editor"), { ssr: false });

interface ChatInputProps {
    placeholder: string;
    conversationId: Id<"conversations">
}

type CreateMessageValues = {
    conversationId: Id<"conversations">;
    workspaceId: Id<"workspaces">;
    body: string;
    image: Id<"_storage"> | undefined;
}

// Loads the saved draft once, then mounts the editor with it. The inner
// component is keyed by conversation so each DM keeps its own draft.
export const ChatInput = ({ placeholder, conversationId }: ChatInputProps) => {
    const workspaceId = useWorkspaceId();
    const { data: draft, isLoading } = useGetDraft({ workspaceId, conversationId });

    if (isLoading) {
        return <div className="px-5 w-full h-[116px]" />;
    }

    return (
        <ConversationEditor
            key={conversationId}
            placeholder={placeholder}
            conversationId={conversationId}
            initialDraft={draft?.body}
        />
    );
}

const ConversationEditor = ({
    placeholder,
    conversationId,
    initialDraft,
}: ChatInputProps & { initialDraft?: string }) => {

    const [editorKey, setEditorKey] = useState(0);
    const [isPending, setIsPending] = useState(false);
    // Only used to seed the editor; later server updates are intentionally ignored.
    const [seed, setSeed] = useState(() => parseDraftBody(initialDraft));
    const workspaceId = useWorkspaceId();
    const { mutate: createMessage } = useCreateMessage();
    const { mutate: generateUploadUrl } = useGenerateUploadUrl();
    const { onChange, cancel, clear } = useDraftAutosave({ workspaceId, conversationId });
    
    const editorRef = useRef<Quill | null>(null);

    const handleSubmit = async ({ body, image }: { body: string, image: File | null}) => {
        try {
            setIsPending(true)
            editorRef?.current?.enable(false)
            cancel()

            const values: CreateMessageValues = {
                conversationId,
                workspaceId,
                body,
                image: undefined,
            }

            if(image) {
                const url = await generateUploadUrl({}, { throwError: true })

                if(!url){
                    throw new Error("Url not found");
                }

                const result = await fetch(url, {
                    method: "POST",
                    headers: { "content-type": image.type },
                    body: image, 
                })

                if(!result.ok){
                    throw new Error("Failed to upload image")
                }

                const { storageId } = await result.json();
                values.image = storageId;
            }

            await createMessage(values, { throwError: true })
            await clear()
            setSeed(undefined)
            setEditorKey((prev) => prev + 1)
        } catch {
            toast.error("Failed to send message")
        } finally {
            setIsPending(false)
            editorRef?.current?.enable(true)
        }
    }

    return(
        <div className="px-5 w-full">
            <Editor
                key={editorKey}
                placeholder={placeholder} 
                onSubmit={handleSubmit} 
                onChange={onChange}
                defaultValue={seed}
                disabled={isPending} 
                innerRef={editorRef}
            />
        </div>
    )
}
