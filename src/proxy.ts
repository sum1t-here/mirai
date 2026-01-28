import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

// createRouteMatcher is a function that will return true if the request matches the given route pattern
const isPublicRoute = createRouteMatcher([
  "/api/inngest(.*)",
]);

// clerkMiddleware is a function that will protect the route
export default clerkMiddleware(async (auth, req) => {
  if (!isPublicRoute(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};