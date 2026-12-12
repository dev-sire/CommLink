import { isAuthenticatedNextjs } from "@convex-dev/auth/nextjs/server";
import { LandingPage } from "@/features/landing/landing-page";

// Public landing page, shown to everyone. Signed-in visitors get an
// "Open CommLink" button that goes to /home (their workspace).
export default async function Page() {
    const isSignedIn = await isAuthenticatedNextjs();
    return <LandingPage isSignedIn={isSignedIn} />;
}
