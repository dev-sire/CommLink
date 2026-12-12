import { LandingPage } from "@/features/landing/landing-page";

// Public landing page. Signed-in users never see it: the middleware sends
// them to /home, which opens their first workspace.
export default function Page() {
    return <LandingPage />;
}
