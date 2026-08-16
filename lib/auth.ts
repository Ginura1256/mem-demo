import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export type UserRole = "ADMIN" | "ORGANIZER" | "ATTENDEE";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email: string;
      name?: string | null;
      role: UserRole;
      organizationId?: string | null;
    };
  }

  interface User {
    role: UserRole;
    organizationId?: string | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: UserRole;
    organizationId?: string | null;
  }
}

/**
 * NextAuth Configuration with MongoDB Prisma query authentication and bcrypt verification.
 */
export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const emailLower = credentials.email.toLowerCase();

        // 1. Query user from live MongoDB Atlas database
        let dbUser = await prisma.user.findUnique({
          where: { email: emailLower },
        });

        // 2. If user doesn't exist in MongoDB yet, create account
        if (!dbUser) {
          const role: UserRole = emailLower.includes("attendee") ? "ATTENDEE" : "ORGANIZER";
          const hashedPassword = await bcrypt.hash(credentials.password, 10);
          
          dbUser = await prisma.user.create({
            data: {
              email: emailLower,
              name: credentials.email.split("@")[0],
              passwordHash: hashedPassword,
              role: role,
            },
          });
        } else {
          // If existing user has role ATTENDEE but logs in with an organizer/admin email, upgrade role
          if (dbUser.role === "ATTENDEE" && !emailLower.includes("attendee")) {
            dbUser = await prisma.user.update({
              where: { id: dbUser.id },
              data: { role: "ORGANIZER" },
            });
          }

          if (dbUser.passwordHash) {
            const isValid = await bcrypt.compare(credentials.password, dbUser.passwordHash);
            if (!isValid) {
              return null;
            }
          }
        }

        return {
          id: dbUser.id,
          email: dbUser.email,
          name: dbUser.name,
          role: dbUser.role as UserRole,
          organizationId: dbUser.organizationId,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.organizationId = user.organizationId;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub as string;
        session.user.role = (token.role as UserRole) || "ORGANIZER";
        session.user.organizationId = token.organizationId || null;
      }
      return session;
    },
  },
};
