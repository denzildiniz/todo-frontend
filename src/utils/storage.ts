import type { User } from "../types/auth.types"

export const storage = {
  getToken: () => localStorage.getItem("token"),

  setToken: (token: string) => {
    localStorage.setItem("token", token)
  },

  removeToken: () => {
    localStorage.removeItem("token")
  },

  getUser: () => {
    const stored = localStorage.getItem("user")
    if (!stored) return null

    try {
      return JSON.parse(stored) as User
    } catch {
      return null
    }
  },

  setUser: (user: User) => {
    localStorage.setItem("user", JSON.stringify(user))
  },

  removeUser: () => {
    localStorage.removeItem("user")
  }
}