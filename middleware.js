import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware();

export const config = {
  matcher: [
    // Protect all routes except static files, API auth, and Clerk routes
    "/((?!_next|.*\\..*|api/webhooks|trpc).*)",
  ],
};
