import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useMemo, useRef, useState } from "react";

type Pending = { resolve: (value: boolean) => void } | null;

export const useConfirm = (
    title: string,
    message: string,
): [() => JSX.Element, () => Promise<unknown>] => {
    const [promise, setPromise] = useState<Pending>(null);

    // Keep the latest values in a ref so ConfirmDialog can keep a stable identity.
    const latest = useRef({ title, message, promise });
    latest.current = { title, message, promise };

    const confirm = () => new Promise((resolve) => {
        setPromise({ resolve });
    });

    const settle = (value: boolean) => {
        latest.current.promise?.resolve(value);
        setPromise(null);
    };

    const settleRef = useRef(settle);
    settleRef.current = settle;

    // Created once. Defining the component inline would give React a new component
    // type on every render, remounting the Dialog and leaving Radix's
    // `pointer-events: none` stuck on <body>.
    const ConfirmDialog = useMemo(() => {
        const Component = () => {
            const { title, message, promise } = latest.current;
            return (
                <Dialog
                    open={promise !== null}
                    onOpenChange={(open) => { if (!open) settleRef.current(false); }}
                >
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>{title}</DialogTitle>
                            <DialogDescription>{message}</DialogDescription>
                        </DialogHeader>
                        <DialogFooter className="pt-2">
                            <Button onClick={() => settleRef.current(false)} variant="outline">Cancel</Button>
                            <Button onClick={() => settleRef.current(true)}>Confirm</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            );
        };
        return Component;
    }, []);

    return [ConfirmDialog, confirm];
};
