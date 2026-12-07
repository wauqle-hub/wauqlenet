import NextAuth, { DefaultSession } from "next-auth";

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [],
    cookies: {
        sessionToken: {
            name: process.env.NODE_ENV === "production" ? "__Secure-authjs.session-token" : "authjs.session-token",
            options: {
                httpOnly: true,
                sameSite: "strict",
                path: "/",
                secure: process.env.NODE_ENV === "production",
            },
        },
    },
    callbacks: {
        async session({ session, token, user }) {
            // Pass the user's first name to the session
            if (session.user && session.user.name) {
                session.user.firstName = session.user.name.split(" ")[0];
            }
            return session;
        },
    },
});

// Extend the session type to include firstName
declare module "next-auth" {
    interface Session {
        user: {
            firstName?: string;
        } & DefaultSession["user"];
    }
}
