// src/App.tsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import { AppLayout } from '@/components/layout/AppLayout'
import { LoginPage } from '@/pages/auth/LoginPage'
import { LandingPage } from '@/pages/vitrine/LandingPage'
import { ContactPage } from '@/pages/vitrine/ContactPage'
import { FaqPage } from '@/pages/vitrine/FaqPage'
import { UsersPage } from '@/pages/users/UsersPage'
import { RegionsPage } from '@/pages/regions/RegionsPage'
import { HeroStatsCrud } from '@/components/vitrine/HeroStatsCrud'

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 5 * 60 * 1000, retry: 1 } },
})

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1e293b',
              color: '#e2e8f0',
              border: '1px solid rgba(255,255,255,0.08)',
              fontSize: '13px',
            },
            success: { iconTheme: { primary: '#10b981', secondary: '#1e293b' } },
            error: { iconTheme: { primary: '#ef4444', secondary: '#1e293b' } },
          }}
        />
        <Routes>
          {/* 🌐 Public vitrine */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<LandingPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* 🔐 Auth */}
          <Route path="/login" element={<LoginPage />} />

          {/* 🏠 Protected app */}
          <Route element={<AppLayout />}>
            <Route path="/users" element={<UsersPage />} />
            <Route path="/regions" element={<RegionsPage />} />
            <Route path="/hero-stats" element={<HeroStatsCrud />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}