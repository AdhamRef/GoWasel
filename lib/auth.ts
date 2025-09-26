// lib/auth.ts
import bcrypt from "bcryptjs"
import CredentialsProvider from "next-auth/providers/credentials"
import GoogleProvider from "next-auth/providers/google"
import { prisma } from "@/lib/prisma"
import { Role } from "@prisma/client"

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null

        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
        })
        if (!user || !user.passwordHash) return null

        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          user.passwordHash
        )
        if (!isPasswordValid) return null

        // ✅ لازم نرجع MongoDB id من الـ DB
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          image: user.image,
          hasCompletedOnboarding: user.hasCompletedOnboarding,
        }
      },
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        try {
          if (!user.email) return false

          let existingUser = await prisma.user.findUnique({
            where: { email: user.email },
          })

          if (!existingUser) {
            existingUser = await prisma.user.create({
              data: {
                name: user.name || "مستخدم جوجل",
                email: user.email,
                image: user.image || null,
                passwordHash: null,
                role: Role.CLIENT,
                hasCompletedOnboarding: false,
              },
            })

            user.isNewUser = true
            user.hasCompletedOnboarding = false
          } else {
            user.isNewUser = false
            user.hasCompletedOnboarding = existingUser.hasCompletedOnboarding
          }

          // ✅ دايمًا نربط user.id بالـ MongoDB id
          user.id = existingUser.id

          return true
        } catch (error) {
          console.error("Google sign in error:", error)
          return false
        }
      }
      return true
    },

    async jwt({ token, user, trigger }) {
      // ✅ Initial login
      if (user) {
        token.id = user.id // هنا الـ MongoDB id
        token.email = user.email
        token.role = user.role
        token.hasCompletedOnboarding = user.hasCompletedOnboarding
        if (user.isNewUser !== undefined) token.isNewUser = user.isNewUser
      }

      // ✅ Always refresh token data from DB
      if (token?.email) {
        if (trigger === "update") {
          const dbUser = await prisma.user.findUnique({
            where: { email: token.email },
            select: { id: true, role: true, hasCompletedOnboarding: true },
          })

          if (dbUser) {
            token.id = dbUser.id
            token.role = dbUser.role
            token.hasCompletedOnboarding = dbUser.hasCompletedOnboarding
          }
        }
      }

      return token
    },

    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string // MongoDB ObjectId
        session.user.role = token.role as string
        session.user.hasCompletedOnboarding =
          token.hasCompletedOnboarding as boolean
        session.user.isNewUser = token.isNewUser as boolean
      }
      return session
    },

    async redirect({ url, baseUrl, token }) {
      if (url.startsWith("/auth/")) return `${baseUrl}${url}`

      if (url.startsWith(baseUrl)) {
        if (token?.hasCompletedOnboarding === false) {
          return `${baseUrl}/onboarding`
        }
        return `${baseUrl}/dashboard`
      }

      return url.startsWith("/") ? `${baseUrl}${url}` : url
    },
  },

  pages: {
    signIn: "/auth/signin",
    signUp: "/auth/signup",
    error: "/auth/error",
  },

  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },
}
