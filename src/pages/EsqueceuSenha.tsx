import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Mail } from 'lucide-react'
import { Logo } from '../components/Logo'

export function EsqueceuSenha() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSuccess('')
    if (!email.trim()) {
      setError('Informe seu e-mail.')
      return
    }
    setLoading(true)
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    })
    if (resetError) {
      setError(resetError.message)
      setLoading(false)
      return
    }
    setSuccess('Enviamos um link de redefinição para seu e-mail.')
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-cream relative overflow-hidden">
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-xl mx-auto pt-16">
        <div className="text-center mb-12">
          <Logo size="xl" showText={false} />
        </div>
        <h2 className="text-2xl font-bold text-navy mb-2 text-center">Redefinir senha</h2>
        <p className="text-gray-500 text-center mb-8">
          Informe seu e-mail para receber o link de redefinição.
        </p>
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-600 text-sm text-center">{error}</div>
        )}
        {success && (
          <div className="mb-4 p-3 rounded-xl bg-green-50 text-green-700 text-sm text-center">{success}</div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-navy/30" />
            <input
              type="email"
              placeholder="Informe um e-mail válido para continuar"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-200 bg-white text-navy font-medium placeholder:text-navy/30 focus:outline-none focus:ring-2 focus:ring-gold/30"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-2xl font-bold text-navy bg-gold shadow-lg shadow-navy/10 hover:shadow-navy/20 transition-all disabled:opacity-50"
          >
            {loading ? 'Enviando...' : 'Enviar link de redefinição'}
          </button>
        </form>
        <p className="mt-8 text-center text-sm text-navy/50 font-medium">
          Lembrou a senha?{' '}
          <Link to="/login" className="text-navy hover:text-gold underline underline-offset-2 font-semibold">
            Entrar
          </Link>
        </p>
        <p className="mt-2 text-center text-sm text-navy/50 font-medium">
          Não tem conta?{' '}
          <Link to="/cadastro" className="text-navy hover:text-gold underline underline-offset-2 font-semibold">
            Cadastre-se
          </Link>
        </p>
      </div>
    </div>
  )
}