import {
    convexAuthNextjsMiddleware,
    createRouteMatcher,
    nextjsMiddlewareRedirect,
} from "@convex-dev/auth/nextjs/server";

// Reachable without signing in.
const isPublicRoute = createRouteMatcher(["/", "/auth", "/api/og"]);
export default convexAuthNextjsMiddleware(async (request, { convexAuth }) => {
    // isAuthenticated() is async in recent @convex-dev/auth versions.
    // It MUST be awaited, otherwise the (truthy) Promise makes every
    // visitor look authenticated.
    const isAuthenticated = await convexAuth.isAuthenticated();

    if (!isPublicRoute(request) && !isAuthenticated) {
        return nextjsMiddlewareRedirect(request, "/auth");
    }
});

export const config = {
    // Run on all routes except static assets.
    matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};
