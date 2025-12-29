import NextAuth from "next-auth"
import { authOptions } from "@/lib/nextauth"

const { handlers } = NextAuth(authOptions)

export const { GET, POST } = handlers
