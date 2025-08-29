# Next.js App Router Config – NextAuth Integration Guide

This branch demonstrates how to add authentication to your Next.js app using the NextAuth library.

## 1. Install NextAuth

Run the following command in your project directory:

```bash
npm install next-auth
```

## 2. Add SessionProvider to the Main Layout (App Router)

**Important:** In Next.js App Router, you cannot use React Context providers (like `SessionProvider` from `next-auth/react`) directly in server components such as `app/layout.tsx`. If you do, you will get a runtime error:

```
React Context is unavailable in Server Components
```

### Why does this happen?

App Router layouts and most components are server components by default. React Context providers must be used in client components.

### Solution: Use a Client Wrapper

Create a wrapper component (e.g., `SessionProviderWrapper`) in your `context` folder and mark it as a client component using `'use client'`. This wrapper should use `SessionProvider` inside it.

**Example:**

`context/SessionProviderWrapper.tsx`

```tsx
"use client";
import { SessionProvider } from "next-auth/react";

export default function SessionProviderWrapper({ children }) {
  return <SessionProvider>{children}</SessionProvider>;
}
```

Then, use this wrapper in your main layout:

`app/layout.tsx`

```tsx
import SessionProviderWrapper from "@/context/SessionProviderWrapper";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SessionProviderWrapper>{children}</SessionProviderWrapper>
      </body>
    </html>
  );
}
```

This ensures the session context is available to your client components without causing server-side errors.

## 3. Create the NextAuth API Route

Create the file `app/api/auth/[...nextauth]/route.ts` and add the following code:

```ts
import NextAuth from "next-auth";

const authOptions = {
  providers: [
    // Add your authentication providers here
  ],
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
```

## 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app.

---

## Branch Navigation

To switch between branches:

```bash
git branch -a
git checkout <branch-name>
```

---

For more details, see the NextAuth documentation: https://next-auth.js.org/
