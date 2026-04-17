import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { authApi } from '@/api/index'
import toast from 'react-hot-toast'

export function LoginPage() {
  const navigate = useNavigate()
  const { setAuth } = useAuthStore()
  const [form, setForm] = useState({ email: '', password: '', two_factor_code: '' })
  const [requires2FA, setRequires2FA] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErrors({})
    try {
      const { data } = await authApi.login(form)
      if (data.requires_2fa) {
        setRequires2FA(true)
        setLoading(false)
        return
      }
      setAuth(data.token, data.user)
      toast.success(`Bonjour, ${data.user.name} !`)
      navigate('/hero-stats')
    } catch (err: any) {
      const errs = err.response?.data?.errors ?? {}
      setErrors(errs)
      toast.error(err.response?.data?.message ?? 'Erreur de connexion')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f7f9f4] flex items-center justify-center p-4 font-sans">
      <div
        className="w-full flex overflow-hidden rounded-2xl shadow-sm"
        style={{ maxWidth: 1380, height: 720, border: '0.5px solid #dde5d8' }}
      >
        {/* ── LEFT PANEL ── */}
        <div className="flex flex-col justify-between bg-white" style={{ flex: '0 0 48%', padding: '40px 48px 36px' }}>
          {/* Brand + lang */}
          <div className="flex items-center justify-between mb-8">
            <span className="font-serif text-2xl tracking-tight text-[#1a2e14]">
              GCF<span className="text-[#4a7c3f]">Platform</span>
            </span>
            <div className="flex items-center gap-3">
              <a
                href="/"
                className="flex items-center gap-1 text-[13px] text-[#6b7c65] hover:text-[#4a7c3f] transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5M12 5l-7 7 7 7"/>
                </svg>
                Retour au site
              </a>
              <div
                className="flex items-center gap-1 text-sm text-[#6b7c65] rounded-full px-3 py-1 cursor-pointer"
                style={{ background: '#f0f5ec', border: '0.5px solid #d4e2cc' }}
              >
                🇲🇬 mg ▾
              </div>
            </div>
          </div>

          {/* Form area */}
          <div className="flex-1 flex flex-col justify-center">
            {!requires2FA ? (
              <>
                <h1 className="font-serif text-[42px] leading-tight text-[#1a2e14] mb-2 tracking-tight">
                  Bonjour !
                </h1>
                <p className="text-[15px] text-[#8a9984] leading-relaxed mb-7 max-w-[540px]">
                  Pour vous connecter à votre compte, renseignez votre adresse email ainsi que votre mot de passe.
                </p>

                <form onSubmit={submit} className="space-y-3">
                  <input
                    type="email"
                    placeholder="Votre adresse email"
                    value={form.email}
                    onChange={set('email')}
                    required
                    className="w-full px-[16px] py-[13px] text-[15px] text-[#1a2e14] rounded-lg outline-none transition-all"
                    style={{
                      background: '#f9fbf7',
                      border: errors.email ? '0.5px solid #e24b4a' : '0.5px solid #d8e4d0',
                    }}
                  />
                  <div>
                    <input
                      type="password"
                      placeholder="Votre mot de passe"
                      value={form.password}
                      onChange={set('password')}
                      required
                      className="w-full px-[16px] py-[13px] text-[15px] text-[#1a2e14] rounded-lg outline-none transition-all"
                      style={{
                        background: '#f9fbf7',
                        border: errors.password ? '0.5px solid #e24b4a' : '0.5px solid #d8e4d0',
                      }}
                    />
                    {/*<a href="#" className="text-[13px] text-[#4a7c3f] mt-1 block">
                      Mot de passe oublié ?
                    </a>*/}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 mt-2 text-[15px] font-medium text-[#e8f0e5] rounded-lg transition-all"
                    style={{ background: loading ? '#3d5c34' : '#1a2e14', letterSpacing: '0.02em' }}
                  >
                    {loading ? 'Connexion…' : 'Étape suivante'}
                  </button>
                </form>
              </>
            ) : (
              <>
                <h1 className="font-serif text-[36px] leading-tight text-[#1a2e14] mb-2 tracking-tight">
                  Vérification
                </h1>
                <p className="text-[15px] text-[#8a9984] leading-relaxed mb-7">
                  Entrez le code à 6 chiffres de votre application d'authentification.
                </p>

                <form onSubmit={submit} className="space-y-3">
                  <div>
                    <input
                      type="text"
                      placeholder="000 000"
                      maxLength={6}
                      value={form.two_factor_code}
                      onChange={set('two_factor_code')}
                      required
                      className="w-full px-[16px] py-[13px] text-center text-[22px] tracking-[0.2em] text-[#1a2e14] rounded-lg outline-none"
                      style={{ background: '#f9fbf7', border: '0.5px solid #d8e4d0' }}
                    />
                    <p className="text-[13px] text-[#8a9984] mt-1">
                      Code valable 30 secondes depuis votre application.
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 text-[15px] font-medium text-[#e8f0e5] rounded-lg"
                    style={{ background: '#1a2e14' }}
                  >
                    {loading ? 'Vérification…' : 'Vérifier'}
                  </button>
                </form>

                <button
                  onClick={() => setRequires2FA(false)}
                  className="text-[13px] text-[#8a9984] mt-3 hover:text-[#4a7c3f] transition-colors"
                >
                  ← Retour à la connexion
                </button>
              </>
            )}
          </div>

          {/* Footer */}
          <div
            className="mt-7 pt-5 text-center"
            style={{ borderTop: '0.5px solid #e8f0e4' }}
          >
            <p className="text-[13px] text-[#b0bfaa]">
              N'hésitez pas à nous contacter
              <br />
              <a href="mailto:support@and.mg" className="text-[#6b9e63]">
                l'administration AND Madagascar
              </a>
            </p>
            <div className="flex items-center justify-center gap-1 mt-2">
              <span className="w-[5px] h-[5px] rounded-full bg-[#6b9e63]" />
              <span className="text-[12px] text-[#c4d4be]">Plateforme sécurisée — AND Madagascar</span>
            </div>
          </div>
        </div>

        {/* ── RIGHT PANEL ── */}
        <div className="relative flex-1 hidden md:block bg-[#c8d9bc] overflow-hidden">
          {/* ── RIGHT image ── */}
          <img
            src="slpix-madagascar.jpg"
            alt="Bureaux AND"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ filter: 'brightness(0.9) saturate(0.85)' }}
          />

          {/* ── RIGHT text ── */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
            <div
              className="text-center px-10 py-8 rounded-2xl"
              style={{
                background: 'rgba(255,255,255,0.12)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: '0.5px solid rgba(255,255,255,0.30)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
                maxWidth: 520,
              }}
            >
              <p className="text-[13px] uppercase tracking-widest text-white/70 mb-3">
                Autorité Nationale Désignée
              </p>
              <p className="font-serif text-[28px] text-white leading-snug mb-3">
                Accès sécurisé à la<br />plateforme GCF Madagascar
              </p>
              <div
                className="w-8 mx-auto mb-3"
                style={{ height: '0.5px', background: 'rgba(255,255,255,0.35)' }}
              />
              <p className="text-[14px] text-white/65 leading-relaxed">
                Espace réservé aux agents accrédités et partenaires institutionnels.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}