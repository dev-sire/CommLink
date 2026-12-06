import {
    convexAuthNextjsMiddleware,
    createRouteMatcher,
    nextjsMiddlewareRedirect,
} from "@convex-dev/auth/nextjs/server";

const isPublicPage = createRouteMatcher(["/auth"]);

export default convexAuthNextjsMiddleware(async (request, { convexAuth }) => {
    // isAuthenticated() is async in recent @convex-dev/auth versions.
    // It MUST be awaited, otherwise the (truthy) Promise makes every
    // visitor look authenticated.
    const isAuthenticated = await convexAuth.isAuthenticated();

    if (!isPublicPage(request) && !isAuthenticated) {
        return nextjsMiddlewareRedirect(request, "/auth");
    }
    if (isPublicPage(request) && isAuthenticated) {
        return nextjsMiddlewareRedirect(request, "/");
    }
});

export const config = {
    // Run on all routes except static assets.
    matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};
