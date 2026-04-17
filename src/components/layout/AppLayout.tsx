import { useEffect, useState } from 'react'
import { Outlet, Navigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { authApi } from '@/api/index'
import { Sidebar } from './Sidebar'

export function AppLayout() {
  const { isAuthenticated, token, setUser, logout } = useAuthStore()
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    // Si token en mémoire → session active, pas besoin de vérifier
    if (token) { setChecking(false); return }

    // Si isAuthenticated persisté mais token perdu (reload) → vérifier /me
    if (isAuthenticated) {
      authApi.me()
        .then(({ data }) => setUser(data.user))
        .catch(() => logout())
        .finally(() => setChecking(false))
    } else {
      setChecking(false)
    }
  }, [])

  if (checking) {
    return (
      <div className="flex min-h-screen bg-slate-950 items-center justify-center">
        <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!isAuthenticated) return <Navigate to="/login" replace />

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <Sidebar />
      <div className="ml-[220px] flex-1 flex flex-col min-h-screen">
        <Outlet />
      </div>
    </div>
  )
}