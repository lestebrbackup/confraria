import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Mail, Lock, User, AlertCircle } from 'lucide-react'
import { Logo } from '../components/Logo'

export function Cadastro() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!nome || !email || !password) {
      setError('Preencha todos os campos.')
      return
    }

    if (password !== confirmPassword) {
      setError('As senhas não coincidem.')
      return
    }

    if (password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres.')
      return
    }

    try {
      setLoading(true)

      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { nome } },
      })

      if (authError) {
        setError(authError.message)
        setLoading(false)
        return
      }

      if (data.user) {
        await supabase.from('profiles').insert({
          id: data.user.id, email, nome, role: 'colaborador',
        })

        setSuccess(
          'Cadastro realizado! Aguarde a aprovação do administrador.'
        )
        setNome('')
        setEmail('')
        setPassword('')
        setConfirmPassword('')
        setLoading(false)
      }
    } catch (err: any) {
      setError(err.message || 'Erro inesperado ao cadastrar.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Logo size="md" showText={false} />
            <span className="text-3xl font-bold text-navy tracking-tight">Confraria ACN</span>
          </div>
          <p className="text-lg text-gray-600 max-w-xs mx-auto">Crie sua conta e aguarde a aprovação.</p>
        </div>

        {error && (
          <div className="mb-7 p-4 rounded-xl bg-red-50 border border-red-100 text-red-800 text-sm font-medium flex items-center gap-3">
            <AlertCircle className="w-5 h-5" />
            {error}
          </div>
        )}

        {success && (
          <div className="mb-7 p-4 rounded-xl bg-green-50 border border-green-100 text-green-800 text-sm font-medium flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-green-500" />
            {success}
          </div>
        )}

        <div className="bg-white rounded-[2rem] shadow-2xl border border-cream p-10">
          <form onSubmit={handleSubmit} className="space-y-7">
            <div>
              <label className="block text-sm font-semibold text-navy/80 mb-2.5">Nome completo</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="text" className="input-field pl-10" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="João da Silva" required />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-navy/80 mb-2.5">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="email" className="input-field pl-10" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="seu@email.com" required />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-navy/80 mb-2.5">Senha</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="password" className="input-field pl-10" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-navy/80 mb-2.5">Confirmar senha</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="password" className="input-field pl-10" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="••••••••" required />
              </div>
            </div>

            <button type="submit" className="w-full btn-gold py-4 font-semibold flex items-center justify-center gap-2 shadow-lg shadow-gold/20 hover:shadow-gold/30 disabled:opacity-70" disabled={loading}>
              {loading ? 'Criando conta...' : 'Criar conta'}
            </button>
          </form>
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-gray-600">Já tem uma conta? <Link to="/login" className="text-navy font-semibold hover:underline">Faça login</Link></p>
        </div>
      </div>
    </div>
  )
}