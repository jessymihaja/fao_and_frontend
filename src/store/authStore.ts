import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: number
  name: string
  email: string
  role: string
  role_label: string
  two_factor_enabled: boolean
  last_login_at: string | null
}

interface AuthState {
  token: string | null
  user: User | null
  isAuthenticated: boolean
  setAuth: (token: string, user: User) => void
  setUser: (user: User) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false,
      setAuth: (token, user) => { set({ token, user, isAuthenticated: true }) },
      setUser: (user) => set({ user }),
      logout: () => { set({ token: null, user: null, isAuthenticated: false })},
    }),
    
    { name: 'gcf-auth', partialize: (s) => ({ token: s.token, user: s.user, isAuthenticated: s.isAuthenticated }) }
  )
)
