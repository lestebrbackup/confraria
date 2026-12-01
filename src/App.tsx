import { lazy, Suspense } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './components/ThemeProvider'
import { Home } from './pages/Home'

const AccountRoutes = lazy(() => import('./AccountRoutes'))
const accountConfigured = Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY)

function AccountArea() {
  if (!accountConfigured) {
import { Convidados } from './pages/Convidados'
    return (
      <section className="mx-auto max-w-xl px-6 py-20">
        <h1 className="text-2xl font-bold">Área de associados indisponível</h1>
        <p className="my-4">O acesso está temporariamente indisponível.</p>
        <Link className="underline" to="/">Voltar ao início</Link>
      </section>
    )
  }

  return (
    <Suspense fallback={<p className="p-6" role="status">Carregando…</p>}>
      <AccountRoutes />
    </Suspense>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <main className="min-h-screen">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<AccountArea />} />
          </Routes>
        </main>
      </BrowserRouter>
    </ThemeProvider>
  )
}
