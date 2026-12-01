import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Mail, Lock, User, AlertCircle, Eye, EyeOff } from 'lucide-react'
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
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!nome || !email || !password || !confirmPassword) {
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
        const { error: profileError } = await supabase.from('profiles').insert({
          id: data.user.id, email, nome, role: 'colaborador',
        })

        if (profileError) {
          setError('Conta criada, mas erro ao criar perfil. Entre em contato com o suporte.')
          setLoading(false)
          return
        }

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
        <div className="text-center mb-8">
          <Logo size="lg" showText={false} />
          <div className="mt-4 flex items-center justify-center gap-1">
            <span className="text-3xl font-black text-navy tracking-tighter">Confraria</span>
            <span className="text-3xl font-black text-navy/60 tracking-tighter">ACN</span>
          </div>
          <p className="mt-3 text-lg text-gray-500 font-medium">Crie sua conta na confraria.</p>
        </div>

        {error && (
          <div className="mb-7 p-4 rounded-2xl bg-cream-dark border border-red-100 text-red-800 text-sm font-medium shadow-inner">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-7 p-4 rounded-2xl bg-cream-dark border border-gold/20 text-navy/80 text-sm font-medium shadow-inner">
            {success}
          </div>
        )}

        <div className="neumo-card p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-navy/80 mb-2.5">Nome completo</label>
              <div className="neumo-input relative group">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-navy/30 group-focus-within:text-gold transition-colors" />
                <input
                  type="text"
                  className="neumo-input-field pl-12 pr-4 py-3.5 w-full rounded-2xl bg-cream border-none text-navy font-medium placeholder:text-navy/30 focus:outline-none focus:ring-0 focus-visible:ring-0 transition-all"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="João da Silva"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-navy/80 mb-2.5">E-mail</label>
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

            <div>
              <label className="block text-sm font-semibold text-navy/80 mb-2.5">Senha</label>
              <div className="neumo-input relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-navy/30 group-focus-within:text-gold transition-colors" />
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
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-navy/30 hover:text-gold transition-colors"
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-navy/80 mb-2.5">Confirmar senha</label>
              <div className="neumo-input relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-navy/30 group-focus-within:text-gold transition-colors" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="neumo-input-field pl-12 pr-10 py-3.5 w-full rounded-2xl bg-cream border-none text-navy font-medium placeholder:text-navy/30 focus:outline-none focus:ring-0 focus-visible:ring-0 transition-all"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full neumo-btn py-4 rounded-2xl font-bold text-navy tracking-tight flex items-center justify-center gap-2 shadow-lg shadow-navy/10 hover:shadow-navy/20 active:shadow-none active:-translate-y-0.5 transition-all disabled:opacity-50 disabled:pointer-events-none bg-gold"
            >
              {loading ? 'Criando conta...' : 'Criar conta'}
            </button>
          </form>
        </div>

        <p className="mt-8 text-center text-sm text-navy/50 font-medium">
          Já tem conta? <Link to="/login" className="text-navy hover:text-gold underline underline-offset-2 font-semibold">Faça login</Link>
        </p>
      </div>
    </div>
  )
}