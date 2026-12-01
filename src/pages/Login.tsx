import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react'
import { Logo } from '../components/Logo'

export function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (authError) {
      setError(authError.message)
      setLoading(false)
      return
    }

    if (data.session) {
      navigate('/dashboard')
    } else {
      setError('Erro ao iniciar sessão.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Logo size="lg" showText={false} />
          <div className="mt-4 flex items-center justify-center gap-1">
            <span className="text-3xl font-black text-navy tracking-tighter">Confraria</span>
            <span className="text-3xl font-black text-navy/60 tracking-tighter">ACN</span>
          </div>
          <p className="mt-3 text-lg text-gray-500 font-medium">Acesse sua conta da confraria.</p>
        </div>

        <div className="neumo-card p-10">
          {error && (
            <div className="mb-7 p-4 rounded-2xl bg-cream-dark border border-red-100 text-red-800 text-sm font-medium shadow-inner">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-7">
            <div>
              <label className="block text-sm font-semibold text-navy/80 mb-2.5">
                E-mail
              </label>
              <div className="neumo-input relative group">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-navy/30 group-focus-within:text-gold transition-colors" />
                <input
                  type="email"
                  className="neumo-input-field pl-12 pr-4 py-3.5 w-full rounded-2xl bg-cream border-none text-navy font-medium placeholder:text-navy/30 focus:outline-none focus:ring-0 focus-visible:ring-0 transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  required
                />
              </div>
            </div>

            <div className="relative">
              <label className="block text-sm font-semibold text-navy/80 mb-2.5">
                Senha
              </label>
              <div className="neumo-input relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy/30 group-focus-within:text-gold transition-colors" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="neumo-input-field pl-12 pr-10 py-3.5 w-full rounded-2xl bg-cream border-none text-navy font-medium placeholder:text-navy/30 focus:outline-none focus:ring-0 focus-visible:ring-0 transition-all"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-navy/30 hover:text-gold transition-colors"
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <a href="#" className="block text-xs text-navy-light hover:text-gold mt-1.5 text-right font-medium">
                Esqueci a senha
              </a>
            </div>

            <div className="neumo-input rounded-2xl p-2">
              <span className="text-xs text-navy/40 text-center block mb-2">
                Informe um e-mail válido para continuar
              </span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full neumo-btn py-4 rounded-2xl font-bold text-navy tracking-tight flex items-center justify-center gap-2 shadow-lg shadow-navy/10 hover:shadow-navy/20 active:shadow-none active:-translate-y-0.5 transition-all disabled:opacity-50 disabled:pointer-events-none"
            >
              {loading ? 'Entrando...' : 'Entrar'}
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>

            <p className="mt-6 text-center text-xs text-navy/50 font-medium">
              Não tem conta?{' '}
              <a href="#" className="text-navy hover:text-gold underline underline-offset-2 font-semibold">
                Cadastre-se
              </a>
            </p>
          </form>
        </div>

        <p className="mt-8 text-xs text-navy/30 text-center tracking-wide">
          Confraria ACN — Gestão de Clubes, Eventos e Convidados
        </p>
      </div>
    </div>
  )
}