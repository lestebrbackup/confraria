  async function handleLogout() { await supabase.auth.signOut(); navigate('/') }
import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { NotificationBell } from '../components/NotificationBell'
import { EmptyState } from '../components/EmptyState'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { Plus, Users, Calendar, Bell } from 'lucide-react'
import { useTheme } from '../components/ThemeProvider'

interface Clube { id: string; nome: string }
interface Evento { id: string; nome: string; status: string; data_evento?: string | null }
interface Convite { id: string; status: string; enviado_em?: string | null }

export function Dashboard() {
  const navigate = useNavigate()
  const [clubes, setClubes] = useState<Clube[]>([])
  const [eventos, setEventos] = useState<Evento[]>([])
  const [convites, setConvites] = useState<Convite[]>([])
  const [loading, setLoading] = useState(true)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => { carregarDados() }, [])

  async function carregarDados() {
    setLoading(true)
    try {
      const [rc, re, rv] = await Promise.all([
        supabase.from('clubes').select('*').order('nome'),
        supabase.from('eventos').select('*').order('criado_em', { ascending: false }).limit(10),
        supabase.from('convites').select('*').order('enviado_em', { ascending: false }).limit(10),
      ])
      setClubes(rc.data ?? [])
      setEventos(re.data ?? [])
      setConvites(rv.data ?? [])
    } catch (e) { console.error('Erro:', e) }
    finally { setLoading(false) }
  }

  async function handleLogout() { await supabase.auth.signOut(); navigate('/login') }

  if (loading) return (<div className="min-h-screen bg-cream flex items-center justify-center"><LoadingSpinner classe="w-8 h-8" /></div>)

  const confirmados = convites.filter((c) => c.status === 'confirmado').length
  const pendentes = convites.filter((c) => c.status === 'pendente').length

  return (
    <div className="min-h-screen bg-cream transition-colors duration-300">
      <nav className="border-b border-gray-200 bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center text-navy font-bold text-xs">ACN</div>
            <span className="font-bold text-navy text-lg tracking-tight">Confraria ACN</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Link to="/dashboard" className="px-3 py-2 text-navy/70 font-medium hover:bg-gray-50 rounded-xl">Dashboard</Link>
            <Link to="/clubes" className="px-3 py-2 text-navy/70 font-medium hover:bg-gray-50 rounded-xl">Clubes</Link>
            <Link to="/eventos" className="px-3 py-2 text-navy/70 font-medium hover:bg-gray-50 rounded-xl">Eventos</Link>
          </div>
          <div className="flex items-center gap-3">
            <NotificationBell />
            <button onClick={toggleTheme} className="p-2 text-navy/60 hover:text-gold rounded-full hover:bg-gray-50">
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
            <button onClick={handleLogout} className="px-3 py-2 text-sm text-red-600 font-medium hover:bg-red-50 rounded-xl">Sair</button>
          </div>
        </div>
      </nav>
    </div>
  )
}