import { NextResponse, NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

// This function will be called on every request to the paths specified in the matcher at lines 29-31.
// Or we can remove the matcher configuration to run this middleware on all paths (for every request).
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // You can add your custom logic here
  // For example, checking if the user is authenticated will be based on the token.
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const protectPaths = ["/profile"];
  const isProtectPath = protectPaths.some((path) => pathname.startsWith(path));

  // Example: Redirect to /signin if not authenticated (using token for better performance)
  if (!token && isProtectPath) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }
}

// can remove config matcher if you want this middleware to run on all paths
// will use this approach if you want to build your own logic into the middleware function

// will match only the /protect path
// export const config = {
//   matcher: "/profile",
// };

// if you want to match multiple paths, use this syntax:
// export const config = {
//   matcher: ["/profile/:path*", "/protect/:path*"],
// };

// Optional: Remove this config to use the default Edge Runtime for better performance
// we can use all "nodejs" runtime into middleware.ts to handle useSession but it is less performance
// export const config = {
//   runtime: "nodejs",
// };
