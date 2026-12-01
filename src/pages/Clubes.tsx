import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { EmptyState } from '../components/EmptyState'
import { Plus, Search, Trash2, Edit2, Users } from 'lucide-react'
import { useTheme } from '../components/ThemeProvider'

interface Clube { id: string; nome: string; logo_url?: string | null; endereco?: string | null; contato?: string | null }

export function Clubes() {
  const navigate = useNavigate()
  const [clubes, setClubes] = useState<Clube[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const { theme, toggleTheme } = useTheme()

  useEffect(() => { carregarClubes() }, [])

  async function carregarClubes() {
    setLoading(true)
    const { data, error } = await supabase.from('clubes').select('*').order('nome')
    if (error) console.error('Erro clubes:', error)
    else setClubes(data ?? [])
    setLoading(false)
  }

  async function excluirClube(id: string, nome: string) {
    if (!window.confirm(`Excluir o clube "${nome}"?`)) return
    const { error } = await supabase.from('clubes').delete().eq('id', id)
    if (error) { alert('Erro ao excluir'); return }
    carregarClubes()
  }

  const filtrados = clubes.filter((c) => c.nome.toLowerCase().includes(search.toLowerCase()))

  if (loading) return (<div className="min-h-screen bg-cream flex items-center justify-center"><LoadingSpinner classe="w-8 h-8" /></div>)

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
            <Link to="/clubes" className="px-3 py-2 text-navy font-medium bg-gray-50 rounded-xl">Clubes</Link>
            <Link to="/eventos" className="px-3 py-2 text-navy/70 font-medium hover:bg-gray-50 rounded-xl">Eventos</Link>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={toggleTheme} className="p-2 text-navy/60 hover:text-gold rounded-full hover:bg-gray-50">
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
            <button onClick={() => { supabase.auth.signOut(); navigate('/login') }} className="px-3 py-2 text-sm text-red-600 font-medium hover:bg-red-50 rounded-xl">Sair</button>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-navy">Clubes</h1>
            <p className="text-gray-500">Gerencie os clubes da sua Confraria</p>
          </div>
          <Link to="/clubes/novo" className="btn-primary px-6 py-3 text-sm">
            <Plus className="w-4 h-4 mr-2" /> Novo clube
          </Link>
        </div>
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar clube..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold focus:border-transparent outline-none"
            />
          </div>
        </div>
        {filtrados.length === 0 ? (
          <EmptyState titulo="Nenhum clube encontrado" descricao="Crie o primeiro clube para começar." actionLabel="Criar clube" onAction={() => navigate('/clubes/novo')} icon={<Users className="w-6 h-6 text-gray-400" />} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtrados.map((clube) => (
              <div key={clube.id} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-navy/5 flex items-center justify-center text-navy font-bold text-sm">
                      {clube.nome.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy">{clube.nome}</h3>
                      <p className="text-xs text-gray-500">{clube.contato || 'Sem contato'}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => navigate(`/clubes/${clube.id}`)} className="p-2 text-gray-400 hover:text-navy rounded-lg hover:bg-gray-50">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => excluirClube(clube.id, clube.nome)} className="p-2 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                {clube.endereco && <p className="text-sm text-gray-600 line-clamp-2">{clube.endereco}</p>}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}