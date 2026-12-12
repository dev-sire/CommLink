'use client'

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useConvexAuth } from "convex/react";
import { Loader, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { UserButton } from "@/features/auth/components/user-button";
import { useGetWorkspaces } from "@/features/workspaces/api/use-get-workspaces";
import { useCreateWorkspaceModal } from "@/features/workspaces/store/use-create-workspace-modal";

export default function Home() {
	const router = useRouter();
	const { isAuthenticated, isLoading: isAuthLoading } = useConvexAuth();
	const { data, isLoading } = useGetWorkspaces();
	const [, setOpen] = useCreateWorkspaceModal();
	const workspaceId = useMemo(() => data?.[0]?._id, [data]);

	// Never treat an unauthenticated session as "no workspaces yet".
	useEffect(() => {
		if (isAuthLoading) return;
		if (!isAuthenticated) router.replace("/auth");
	}, [isAuthLoading, isAuthenticated, router]);

	useEffect(() => {
		if (isAuthLoading || !isAuthenticated || isLoading) return;
		if (workspaceId) router.replace(`/workspace/${workspaceId}`);
	}, [isAuthLoading, isAuthenticated, isLoading, workspaceId, router]);

	const showEmptyState = !isAuthLoading && isAuthenticated && !isLoading && !workspaceId;

	if (!showEmptyState) {
		return (
			<div className="h-full flex-1 flex items-center justify-center">
				<Loader className="size-6 animate-spin text-muted-foreground" />
			</div>
		);
	}

	return (
		<div className="relative h-full flex-1 flex items-center justify-center bg-[#001a6e] p-6">
			<div className="absolute right-4 top-4">
				<UserButton />
			</div>
			<div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl">
				<h1 className="text-2xl font-semibold tracking-tight">Welcome to CommLink</h1>
				<p className="mt-2 text-sm text-muted-foreground">
					You aren&apos;t part of a workspace yet. Create one for your team, or
					open an invite link someone sent you to join theirs.
				</p>
				<Button className="mt-6 w-full" size="lg" onClick={() => setOpen(true)}>
					<Plus className="mr-2 size-4" />
					Create a workspace
				</Button>
			</div>
		</div>
	);
}
