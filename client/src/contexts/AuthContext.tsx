import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'
import { authService } from '../services/auth.service'
import type { LoginInput, RegisterInput, Permission } from '../types/api'

interface User {
  id: number
  username: string
  role?: string
}

interface AuthContextType {
  user: User | null
  permissions: Permission[]
  isAuthenticated: boolean
  loading: boolean
  login: (data: LoginInput) => Promise<void>
  register: (data: RegisterInput) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

function parseJwt(token: string): User | null {
  try {
    const base64 = token.split('.')[1]
    const decoded = JSON.parse(atob(base64))
    return {
      id: decoded.id,
      username: decoded.username,
      role: decoded.role,
    }
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [permissions, setPermissions] = useState<Permission[]>([])
  const [loading, setLoading] = useState(true)

  const fetchPermissions = useCallback(async () => {
    try {
      const { data } = await authService.getMyPermissions()
      setPermissions(data)
    } catch {
      setPermissions([])
    }
  }, [])

  useEffect(() => {
    const token = localStorage.getItem('accessToken')
    if (token) {
      const decoded = parseJwt(token)
      if (decoded) {
        setUser(decoded)
        fetchPermissions()
      } else {
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
      }
    }
    setLoading(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const login = useCallback(async (data: LoginInput) => {
    const { data: tokens } = await authService.login(data)
    localStorage.setItem('accessToken', tokens.accessToken)
    localStorage.setItem('refreshToken', tokens.refreshToken)

    const decoded = parseJwt(tokens.accessToken)
    setUser(decoded)
    fetchPermissions()
  }, [fetchPermissions])

  const register = useCallback(async (data: RegisterInput) => {
    await authService.register(data)
  }, [])

  const logout = useCallback(async () => {
    const refreshToken = localStorage.getItem('refreshToken')
    if (refreshToken) {
      try {
        await authService.logout(refreshToken)
      } catch {
        // ignore
      }
    }
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    setUser(null)
    setPermissions([])
  }, [])

  return (
    <AuthContext.Provider value={{ user, permissions, isAuthenticated: !!user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within an AuthProvider')
  return context
}
