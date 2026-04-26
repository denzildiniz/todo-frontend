import { createContext, useState, useEffect } from "react"
import type { ReactNode } from "react"
import { authService } from "../services/authService"
import { storage } from "../utils/storage"
import type { User, LoginPayload } from "../types/auth.types"

interface AuthContextType {
  user: User | null
  login: (data: LoginPayload) => Promise<void>
  logout: () => void
  loading: boolean
}

export const AuthContext = createContext<AuthContextType | null>(null)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => storage.getUser())
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!user && storage.getToken()) {
      setUser(storage.getUser())
    }
  }, [user])

  const login = async (data: LoginPayload) => {
    setLoading(true)

    try {
      const res = await authService.login(data)

      storage.setToken(res.token)
      storage.setUser(res.user)
      setUser(res.user)
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    storage.removeToken()
    storage.removeUser()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}