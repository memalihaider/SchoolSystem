import { authOptions } from "@/lib/nextauth"
import NextAuth from "next-auth"

const { auth } = NextAuth(authOptions)

export async function getSession() {
  return await auth()
}

export async function getCurrentUser() {
  const session = await getSession()
  return session?.user || null
}
