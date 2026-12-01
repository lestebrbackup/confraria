import { useState, useEffect, createContext, useContext, ReactNode } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './lib/supabase'
import { Profile } from './types/database'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { Cadastro } from './pages/Cadastro'
import { EsqueceuSenha } from './pages/EsqueceuSenha'
import { Dashboard } from './pages/Dashboard'
import { Clubes } from './pages/Clubes'
import { ClubeForm } from './pages/ClubeForm'
import { Eventos } from './pages/Eventos'
import { EventoForm } from './pages/EventoForm'
import { Convidados } from './pages/Convidados'
import { ConvidadoForm } from './pages/ConvidadoForm'
import { Convites } from './pages/Convites'
import { CheckIn } from './pages/CheckIn'
import { ThemeProvider } from './components/ThemeProvider'

interface AuthContextType { profile: Profile | null; loading: boolean; signOut: () => Promise<void> }
const AuthContext = createContext<AuthContextType>({ profile: null, loading: true, signOut: async () => {} })

export function AuthProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    let mounted = true
    const init = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (mounted && user) { const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single(); setProfile(data) }
      else if (mounted) setProfile(null)
      setLoading(false)
    }
    init()
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      if (mounted) { if (session?.user) { supabase.from('profiles').select('*').eq('id', session.user.id).single().then(({ data }) => setProfile(data)) } else { setProfile(null) } }
    })
    return () => { mounted = false; authListener.subscription.unsubscribe() }
  }, [])
  const signOut = async () => { await supabase.auth.signOut(); setProfile(null) }
  return <AuthContext.Provider value={{ profile, loading, signOut }}>{children}</AuthContext.Provider>
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <main className="min-h-screen">
            <Routes>
              <Route path="/cadastro" element={<Cadastro />} />
              <Route path="/login" element={<Login />} />
              <Route path="/esqueceu-senha" element={<EsqueceuSenha />} />
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/clubes" element={<Clubes />} />
              <Route path="/clubes/novo" element={<ClubeForm />} />
              <Route path="/clubes/:id" element={<ClubeForm />} />
              <Route path="/eventos" element={<Eventos />} />
              <Route path="/eventos/novo" element={<EventoForm />} />
              <Route path="/eventos/:id/editar" element={<EventoForm />} />
              <Route path="/eventos/:id/convites" element={<Convites eventoId={''} />} />
              <Route path="/convidados" element={<Convidados />} />
              <Route path="/convidados/novo" element={<ConvidadoForm />} />
              <Route path=\"/convidados/:id/editar\" element={<ConvidadoForm />} />
              <Route path=\"/check-in\" element={<CheckIn />} />
              <Route path=\"*\" element={<Navigate to=\"/\" replace />} />
            </Routes>
          </main>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}
import { useState, useEffect, createContext, useContext, ReactNode } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './lib/supabase'
import { Profile } from './types/database'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { Cadastro } from './pages/Cadastro'
import { EsqueceuSenha } from './pages/EsqueceuSenha'
import { Dashboard } from './pages/Dashboard'
import { Clubes } from './pages/Clubes'
import { ClubeForm } from './pages/ClubeForm'
import { Eventos } from './pages/Eventos'
import { EventoForm } from './pages/EventoForm'
import { Convidados } from './pages/Convidados'
import { ConvidadoForm } from './pages/ConvidadoForm'
import { Convites } from './pages/Convites'
import { CheckIn } from './pages/CheckIn'
import { ThemeProvider } from './components/ThemeProvider'

interface AuthContextType { profile: Profile | null; loading: boolean; signOut: () => Promise<void> }
const AuthContext = createContext<AuthContextType>({ profile: null, loading: true, signOut: async () => {} })

export function AuthProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    let mounted = true
    const init = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (mounted && user) { const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single(); setProfile(data) }
      else if (mounted) setProfile(null)
      setLoading(false)
    }
    init()
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      if (mounted) { if (session?.user) { supabase.from('profiles').select('*').eq('id', session.user.id).single().then(({ data }) => setProfile(data)) } else { setProfile(null) } }
    })
    return () => { mounted = false; authListener.subscription.unsubscribe() }
  }, [])
  const signOut = async () => { await supabase.auth.signOut(); setProfile(null) }
  return <AuthContext.Provider value={{ profile, loading, signOut }}>{children}</AuthContext.Provider>
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <main className="min-h-screen">
            <Routes>
              <Route path="/cadastro" element={<Cadastro />} />
              <Route path="/login" element={<Login />} />
              <Route path="/esqueceu-senha" element={<EsqueceuSenha />} />
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/clubes" element={<Clubes />} />
              <Route path="/clubes/novo" element={<ClubeForm />} />
              <Route path="/clubes/:id" element={<ClubeForm />} />
              <Route path="/eventos" element={<Eventos />} />
              <Route path="/eventos/novo" element={<EventoForm />} />
              <Route path="/eventos/:id/editar" element={<EventoForm />} />
              <Route path="/eventos/:id/convites" element={<Convites eventoId={''} />} />
              <Route path="/convidados" element={<Convidados />} />
              <Route path="/convidados/novo" element={<ConvidadoForm />} />
              <Route path="/convidados/:id/editar" element={<ConvidadoForm />} />
              <Route path="/check-in" element={<CheckIn />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}
import { useState, useEffect, createContext, useContext, ReactNode } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './lib/supabase'
import { Profile } from './types/database'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { Cadastro } from './pages/Cadastro'
import { EsqueceuSenha } from './pages/EsqueceuSenha'
import { Dashboard } from './pages/Dashboard'
import { Clubes } from './pages/Clubes'
import { ClubeForm } from './pages/ClubeForm'
import { Eventos } from './pages/Eventos'
import { EventoForm } from './pages/EventoForm'
import { Convidados } from './pages/Convidados'
import { ConvidadoForm } from './pages/ConvidadoForm'
import { Convites } from './pages/Convites'
import { CheckIn } from './pages/CheckIn'
import { ThemeProvider } from './components/ThemeProvider'
import { useState, useEffect, createContext, useContext, ReactNode } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './lib/supabase'
import { Profile } from './types/database'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { Cadastro } from './pages/Cadastro'
import { EsqueceuSenha } from './pages/EsqueceuSenha'
import { Dashboard } from './pages/Dashboard'
import { Clubes } from './pages/Clubes'
import { CheckIn } from './pages/CheckIn'
import { ClubeForm } from './pages/ClubeForm'
import { Eventos } from './pages/Eventos'
import { EventoForm } from './pages/EventoForm'
import { Convidados } from './pages/Convidados'
import { ConvidadoForm } from './pages/ConvidadoForm'
import { Convites } from './pages/Convites'
import { ThemeProvider } from './components/ThemeProvider'

interface AuthContextType { profile: Profile | null; loading: boolean; signOut: () => Promise<void> }
const AuthContext = createContext<AuthContextType>({ profile: null, loading: true, signOut: async () => {} })

export function AuthProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    let mounted = true
    const init = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (mounted && user) { const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single(); setProfile(data) }
      else if (mounted) setProfile(null)
      setLoading(false)
    }
    init()
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      if (mounted) { if (session?.user) { supabase.from('profiles').select('*').eq('id', session.user.id).single().then(({ data }) => setProfile(data)) } else { setProfile(null) } }
    })
    return () => { mounted = false; authListener.subscription.unsubscribe() }
  }, [])
  const signOut = async () => { await supabase.auth.signOut(); setProfile(null) }
  return <AuthContext.Provider value={{ profile, loading, signOut }}>{children}</AuthContext.Provider>
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <main className="min-h-screen">
            <Routes>
              <Route path="/cadastro" element={<Cadastro />} />
              <Route path="/login" element={<Login />} />
              <Route path="/esqueceu-senha" element={<EsqueceuSenha />} />
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/clubes" element={<Clubes />} />
              <Route path="/clubes/novo" element={<ClubeForm />} />
              <Route path="/clubes/:id" element={<ClubeForm />} />
              <Route path="/eventos" element={<Eventos />} />
              <Route path="/eventos/novo" element={<EventoForm />} />
              <Route path="/eventos/:id/editar" element={<EventoForm />} />
              <Route path="/eventos/:id/convites" element={<Convites eventoId={''} />} />
              <Route path="/convidados" element={<Convidados />} />
              <Route path="/convidados/novo" element={<ConvidadoForm />} />
              <Route path="/convidados/:id/editar" element={<ConvidadoForm />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}
import { useState, useEffect, createContext, useContext, ReactNode } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './lib/supabase'
import { Profile } from './types/database'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { Cadastro } from './pages/Cadastro'
import { EsqueceuSenha } from './pages/EsqueceuSenha'
import { Dashboard } from './pages/Dashboard'
import { Clubes } from './pages/Clubes'
import { ClubeForm } from './pages/ClubeForm'
import { Eventos } from './pages/Eventos'
import { EventoForm } from './pages/EventoForm'
import { Convidados } from './pages/Convidados'
import { ConvidadoForm } from './pages/ConvidadoForm'
import { Convites } from './pages/Convites'
import { ThemeProvider } from './components/ThemeProvider'
import { lazy, Suspense } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './components/ThemeProvider'
import { Home } from './pages/Home'

const AccountRoutes = lazy(() => import('./AccountRoutes'))
const accountConfigured = Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY)

function AccountArea() {
  if (!accountConfigured) {
    return (
      <section className="mx-auto max-w-xl px-6 py-20">
        <h1 className="text-2xl font-bold">Área de associados indisponível</h1>
        <p className="my-4">O acesso está temporariamente indisponível.</p>
            <Route path="/check-in" element={<CheckIn />} />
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
