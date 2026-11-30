import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Mail, Lock, ArrowRight, AlertCircle } from 'lucide-react'
import { Logo } from '../components/Logo'

export function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const [resetEmail, setResetEmail] = useState('')
  const [resetLoading, setResetLoading] = useState(false)
  const [resetSuccess, setResetSuccess] = useState('')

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
      navigate('/')
    } else {
      setError('Erro ao iniciar sessão.')
      setLoading(false)
    }
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setResetLoading(true)
    setResetSuccess('')

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(resetEmail, {
      redirectTo: `${window.location.origin}/login`,
    })

    if (resetError) {
      setError(resetError.message)
      setResetLoading(false)
      return
    }

    setResetSuccess('Link de recuperação enviado para seu e-mail.')
    setResetLoading(false)
    setResetEmail('')
  }

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Logo size="md" showText={false} />
            <span className="text-3xl font-bold text-navy tracking-tight">Confraria ACN</span>
          </div>
          <p className="text-lg text-gray-600 max-w-xs mx-auto">Acesse sua conta da confraria.</p>
        </div>

        <div className="bg-white rounded-[2rem] shadow-2xl border border-cream p-10">
          {error && (
            <div className="mb-7 p-4 rounded-xl bg-red-50 border border-red-100 text-red-800 text-sm font-medium">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-7">
            <div>
              <label className="block text-sm font-semibold text-navy/80 mb-2.5">
                E-mail
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  className="input-field pl-10"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-navy/80 mb-2.5">
                Senha
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  className="input-field pl-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-gold py-4 font-semibold flex items-center justify-center gap-2 shadow-lg shadow-gold/20 hover:shadow-gold/30"
            >
              {loading ? 'Entrando...' : 'Entrar'}
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          <div className="flex justify-between items-center pt-4">
            <Link to="/cadastro" className="text-sm text-navy font-semibold hover:underline">
              Criar conta
            </Link>
            <button
              onClick={() => {
                const el = document.getElementById('reset-form')
                if (el) el.classList.toggle('hidden')
              }}
              className="text-sm text-gray-500 hover:text-navy underline"
            >
              Esqueceu a senha?
            </button>
          </div>

          <form
            id="reset-form"
            className="hidden mt-6 space-y-4"
            onSubmit={handleResetPassword}
          >
            <div>
              <label className="block text-xs font-semibold text-navy/80 mb-2">
                E-mail para recuperação
              </label>
              <input
                type="email"
                className="input-field"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="seu@email.com"
                required
              />
            </div>
            <button
              type="submit"
              disabled={resetLoading}
              className="w-full btn-primary py-3 font-semibold flex items-center justify-center gap-2"
            >
              {resetLoading ? 'Enviando...' : 'Enviar link de recuperação'}
            </button>
            {resetSuccess && (
              <div className="p-3 rounded-xl bg-green-50 border border-green-100 text-green-800 text-sm font-medium">
                <AlertCircle className="w-4 h-4 text-green-500 inline mr-2" />
                {resetSuccess}
              </div>
            )}
          </form>

        </div>
      </div>
    </div>
  )
}