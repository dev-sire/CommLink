import { LucideIcon } from "lucide-react";

interface EmptyStateProps {
    icon: LucideIcon;
    title: string;
    description: string;
}

export const EmptyState = ({ icon: Icon, title, description }: EmptyStateProps) => (
    <div className="flex flex-1 flex-col items-center justify-center gap-y-2 p-8 text-center">
        <Icon className="size-10 text-muted-foreground" />
        <p className="text-lg font-medium">{title}</p>
        <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
    </div>
);
