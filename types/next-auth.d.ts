import NextAuth from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      email: string
      name: string
      role: string
      schoolId?: string
      schoolName?: string
    }
  }

  interface User {
    id: string
    email: string
    name: string
    role: string
    schoolId?: string
    schoolName?: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string
    role: string
    schoolId?: string
    schoolName?: string
  }
}
