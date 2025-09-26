// lib/auth-helpers.ts
import { getServerSession } from "next-auth"
import { authOptions } from "./auth"
import { Role } from "@prisma/client"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"

export async function getCurrentUser() {
  const session = await getServerSession(authOptions)
  return session?.user
}

export async function requireAuth() {
  const user = await getCurrentUser()
  if (!user) {
    redirect("/auth/signin")
  }
  return user
}

export async function requireOnboardingCompleted() {
  const user = await requireAuth()
  
  // IMPORTANT: Always check database for most up-to-date onboarding status
  // Don't rely on session data which might be cached
  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
    select: { hasCompletedOnboarding: true, role: true }
  })
  
  // If user hasn't completed onboarding, redirect to onboarding page
  if (!dbUser?.hasCompletedOnboarding) {
    redirect("/onboarding")
  }

  console.log(dbUser)
  
  return dbUser
}

export async function requireRole(allowedRoles: Role[]) {
  const user = await requireOnboardingCompleted() // Ensure onboarding is completed first
  if (!allowedRoles.includes(user.role)) {
    redirect(`/unauthorized`)
  }
  return user
}

export async function requireAdmin() {
  return requireRole([Role.ADMIN, Role.OPERATOR])
}

// Special function for onboarding page to check if user should be there
export async function requireOnboardingIncomplete() {
  const user = await requireAuth()
  
  // IMPORTANT: Always check database for most up-to-date onboarding status
  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
    select: { hasCompletedOnboarding: true }
  })
  
  // If user has already completed onboarding, redirect to dashboard
  if (dbUser?.hasCompletedOnboarding) {
    redirect("/dashboard")
  }
  
  return user
}