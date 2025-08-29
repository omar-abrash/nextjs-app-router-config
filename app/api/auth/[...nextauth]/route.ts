import NextAuth from "next-auth";

const authOptions = {
  providers: [
    // Add your authentication providers here
  ],
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
