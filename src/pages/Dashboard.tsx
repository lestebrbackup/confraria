import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { NotificationBell } from '../components/NotificationBell'
import { useTheme } from '../components/ThemeProvider'

const sections = [
  { table: 'clubes', title: 'Clubes' },
  { table: 'eventos', title: 'Eventos' },
  { table: 'convites', title: 'Convites' },
] as const

export function Dashboard() {
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()
  const [counts, setCounts] = useState<(number | null)[] | null>(null)
  const [logoutError, setLogoutError] = useState(false)

  useEffect(() => {
    let active = true

    void Promise.allSettled(sections.map(async ({ table }) => {
      const { count, error } = await supabase.from(table).select('id', { count: 'exact', head: true })
      return error ? null : count
    })).then(results => {
      if (active) setCounts(results.map(result => result.status === 'fulfilled' ? result.value : null))
    })

    return () => { active = false }
  }, [])

  async function handleLogout() {
    setLogoutError(false)
    const { error } = await supabase.auth.signOut()
    if (error) setLogoutError(true)
    else navigate('/', { replace: true })
  }

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-gray-200">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link to="/" className="font-bold text-navy">Confraria ACN</Link>
          <div className="flex items-center gap-3">
            <NotificationBell />
            <button type="button" onClick={toggleTheme} className="px-2 py-2"
              aria-label={theme === 'light' ? 'Ativar tema escuro' : 'Ativar tema claro'}>
              {theme === 'light' ? '☾' : '☀'}
            </button>
            <button type="button" className="px-2 py-2 text-red-600" onClick={handleLogout}>Sair</button>
          </div>
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-4 py-8" aria-labelledby="dashboard-title">
        {logoutError && <p className="mb-4 text-red-600" role="alert">Não foi possível encerrar a sessão. Tente novamente.</p>}
        <h1 id="dashboard-title" className="mb-5 text-3xl font-bold text-navy">Painel da Confraria</h1>
        <dl className="grid gap-4 sm:grid-cols-3">
          {sections.map(({ table, title }, index) => (
            <div key={table} className="rounded-2xl border border-gray-200 px-5 py-4">
              <dt className="font-semibold text-navy">{title}</dt>
              <dd className="mt-2 text-navy">{counts === null ? 'Carregando…' : counts[index] ?? 'Consulta indisponível'}</dd>
            </div>
          ))}
        </dl>
        <Link to="/clubes" className="mt-6 inline-block rounded-xl border border-gold px-4 py-3 font-semibold text-navy">
          Ver clubes
        </Link>
      </section>
    </div>
  )
}
