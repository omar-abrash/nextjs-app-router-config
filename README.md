# Next.js App Router Config – NextAuth Integration Guide

This branch demonstrates how to add authentication to your Next.js app using the NextAuth library.

## 1. Install NextAuth

Run the following command in your project directory:

```bash
npm install next-auth
```

## 2. Add SessionProvider to the Main Layout

Wrap your app with the session provider to enable authentication context across all pages. In `app/layout.tsx`, add:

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
