// eslint-disable-next-line @typescript-eslint/no-unused-vars
import NextAuth from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      name: string
    } & DefaultSession["user"]
  }

  interface User {
    id: string
    username: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string
    name: string
    username: string
  }
}