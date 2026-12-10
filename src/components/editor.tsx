import Quill, { type QuillOptions } from "quill";
import { MutableRefObject, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import { PiTextAa } from "react-icons/pi";
import { MdSend } from "react-icons/md";
import { ImageIcon, Smile, XIcon } from "lucide-react";
import { Hint } from "./hint";
import { Delta, Op } from "quill/core";
import { cn } from "@/lib/utils";
import { EmojiPopover } from "./editor-popover";
import Image from "next/image";
import "quill/dist/quill.snow.css";

type EditorType = {
    image: File | null;
    body: string;
}

interface EditorProps {
    onSubmit: ({ image, body }: EditorType) => void;
    onCancel?: () => void;
    placeholder?: string;
    defaultValue?: Delta | Op[];
    disabled?: boolean;
    innerRef?: MutableRefObject<Quill | null>;
    variant?: "create" | "update";
    // Fires on every content change (used for draft autosave).
    onChange?: (body: string, isEmpty: boolean) => void;
}

const Editor = ({ 
    variant = "create",
    onCancel,
    onSubmit,
    placeholder = "Write something...",
    defaultValue = [],
    disabled = false,
    innerRef,
    onChange,
}: EditorProps) => {

    const [text, setText] = useState("");
    const [image, setImage] = useState<File | null>(null);
    const [isToolbarVisible, setIsToolbarVisible] = useState(true);

    const containerRef = useRef<HTMLDivElement>(null);
    const submitRef = useRef(onSubmit);
    const placeholderRef = useRef(placeholder);
    const quillRef = useRef<Quill | null>(null);
    const defaultValueRef = useRef(defaultValue);
    const disabledRef = useRef(disabled);
    const changeRef = useRef(onChange);
    const imageElementRef = useRef<HTMLInputElement>(null)

    useLayoutEffect(() => {
        submitRef.current = onSubmit;
        placeholderRef.current = placeholder;
        defaultValueRef.current = defaultValue;
        disabledRef.current = disabled;
        changeRef.current = onChange;
    })

    useEffect(() => {
        if(!containerRef.current) return;

        const container = containerRef.current;
        const editorContainer = container.appendChild(
            container.ownerDocument.createElement("div")
        );

        const options: QuillOptions = {
            modules: {
                toolbar: [
                    ["bold", "italic", "strike"],
                    ["link"],
                    [{ list: "ordered" }, { list: "bullet" }],
                ],
                keyboard: {
                    bindings: {
                        enter: {
                            key: 'Enter',
                            handler: () => {
                                const text = quill.getText();
                                const addedImage = imageElementRef.current?.files?.[0] || null;

                                const isEmpty = !addedImage && text.replace(/<(.|\n)*?>/g, "").trim().length === 0;

                                if(isEmpty) return;

                                const body = JSON.stringify(quill.getContents());
                                submitRef.current?.({ body, image: addedImage });
                            },
                        },
                        shift_enter: {
                            key: 'Enter',
                            shiftKey: true,
                            handler: () => {
                                quill.insertText(quill.getSelection()?.index || 0, "\n")
                            },
                        },
                    },
                },
            },
            placeholder: placeholderRef.current,
            theme: 'snow',
        };

        const quill = new Quill(editorContainer, options);
        quillRef.current = quill;
        quillRef.current.focus();

        if(innerRef){
            innerRef.current = quill;
        }

        quill.setContents(defaultValueRef.current);
        setText(quill.getText());
        quill.on(Quill.events.TEXT_CHANGE, () => {
            setText(quill.getText());
            const isEmpty = quill.getText().trim().length === 0;
            changeRef.current?.(JSON.stringify(quill.getContents()), isEmpty);
        })

        return () => {
            quill.off(Quill.events.TEXT_CHANGE);
            if(container){
                container.innerHTML = "";
            }
            if(quillRef.current){
                quillRef.current = null;
            }
            if(innerRef){
                innerRef.current = null;
            }
        };
    }, [innerRef]);

    const toggleToolbar = () => {
        setIsToolbarVisible((current) => !current);
        const toolbarElement = containerRef.current?.querySelector(".ql-toolbar");

        if(toolbarElement){
            toolbarElement.classList.toggle("hidden");
        }
    }

    const onEmojiSelect = (emojiValue: string) => {
        const quill = quillRef.current;
        quill?.insertText(quill?.getSelection()?.index || 0, emojiValue)
    }

    const isEmpty = !image && text.replace(/<(.|\n)*?>/g, "").trim().length === 0;

    return(
        <div className="flex flex-col">
            <input 
                type="file"
                accept="image/*"
                ref={imageElementRef}
                onChange={(event) => setImage(event.target.files![0])}
                className="hidden"
            />
            <div className={cn(
                "flex flex-col border border-slate-200 rounded-md overflow-hidden focus-within:shadow-sm transition bg-white",
                disabled && "opacity-50"
            )}>
                <div ref={containerRef} className="h-full ql-custom" />
                {!!image && (
                    <div className="p-2">
                        <div className="relative flex items-center justify-center size-[62px] group/image">
                            <Hint label="Remove image">
                                <button
                                    onClick={() => {
                                        setImage(null);
                                        imageElementRef.current!.value = ""
                                    }}
                                    className="hidden group-hover/image:flex rounded-full bg-black/70 hover:bg-black absolute -top-2.5 -right-2.5 text-white size-6 z-[4] border-2 border-white items-center justify-center"
                                    >
                                    <XIcon />
                                </button>
                            </Hint>
                            <Image 
                                src={URL.createObjectURL(image)}
                                alt="Uploaded"
                                fill
                                className="rounded-xl overflow-hidden border object-cover"
                            />
                        </div>
                    </div>
                )}
                <div className="flex px-2 pb-2 z-[5] bg-white">
                    <Hint label={isToolbarVisible ? "Hide formatting" : "Show formatting"}>
                        <Button disabled={disabled} size="iconSm" variant="ghost" onClick={toggleToolbar}>
                            <PiTextAa className="size-4" />
                        </Button>
                    </Hint>
                    <EmojiPopover onEmojiSelect={onEmojiSelect}>
                        <Button disabled={disabled} size="iconSm" variant="ghost">
                            <Smile className="size-4" />
                        </Button>
                    </EmojiPopover>
                    {variant === "create" && (
                        <Hint label="Image">
                            <Button disabled={disabled} size="iconSm" variant="ghost" onClick={() => imageElementRef.current?.click()}>
                                <ImageIcon className="size-4" />
                            </Button>
                        </Hint>
                    )}
                    {variant === "update" && (
                        <div className="ml-auto flex items-center gap-x-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={onCancel}
                                disabled={disabled}
                            >
                                Cancel
                            </Button>
                            <Button
                                size="sm"
                                onClick={() => {
                                    onSubmit({
                                        body: JSON.stringify(quillRef.current?.getContents()),
                                        image,
                                    })
                                }}
                                disabled={disabled || isEmpty}
                                className="bg-[#007a5a] hover:bg-[#007a5a]/80 text-white"
                            >
                                Save
                            </Button>
                        </div>
                    )}
                    {variant === "create" && (
                        <Button 
                            disabled={disabled || isEmpty} 
                            size="iconSm" 
                            className={cn("ml-auto",
                                isEmpty 
                                    ? "bg-white hover:bg-white text-muted-foreground"
                                    : "bg-[#007a5a] hover:bg-[#007a5a]/80 text-white",
                            )} 
                            onClick={() => {
                                onSubmit({
                                    body: JSON.stringify(quillRef.current?.getContents()),
                                    image,
                                })
                            }}
                        >
                            <MdSend className="size-4" />
                        </Button>
                    )}
                </div>
            </div>
            {variant === "create" && (
                <div className={cn(
                        "p-2 text-[10px] text-muted-foreground flex justify-end opacity-0 transition",
                        !isEmpty && "opacity-100",
                )}>
                    <p>
                        <strong>Shift + Return</strong> to add a new line.
                    </p>
                </div>
            )}
        </div>
    )
}

export default Editor;