# Protecting Routes with Middleware (App Router)

This project demonstrates how to protect URLs in a Next.js App Router application using the built-in `middleware.ts` file, instead of a context wrapper.

## Why Use Middleware?

Middleware in Next.js runs before a request is completed, allowing you to check authentication and redirect users as needed. This approach is more efficient and secure for route protection compared to client-side context wrappers, as it prevents unauthorized access at the edge/server level.

## How It Works

1. **Define Protected Routes:**

- In `middleware.ts`, specify which paths should be protected (e.g., `/profile`).

2. **Check Authentication:**

- The middleware checks for a valid session, token, or cookie.

3. **Redirect if Unauthenticated:**

- If the user is not authenticated, the middleware redirects them to `/signin` or another public page.

## Example

```ts
// middleware.ts (simplified example)
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const isAuthenticated = /* your logic to check auth, e.g.,token, cookie or header */;
  const protectedPaths = ['/profile'];
  const { pathname } = request.nextUrl;

  if (protectedPaths.some((path) => pathname.startsWith(path)) && !isAuthenticated) {
   return NextResponse.redirect(new URL('/signin', request.url));
  }
  return NextResponse.next();
}
```

## Benefits

- **Centralized Protection:** All route protection logic is in one place.
- **Edge Security:** Prevents unauthorized access before rendering any page.
- **No Client-Side Flicker:** Users are redirected before any protected content loads.

## When to Use Context Wrappers?

Context wrappers are still useful for sharing session data or user info across components, but for actual route protection, prefer middleware in the App Router.

---

For more details, see the official [Next.js Middleware documentation](https://nextjs.org/docs/app/building-your-application/routing/middleware).
