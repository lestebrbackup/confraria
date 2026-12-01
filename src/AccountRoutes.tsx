import { useEffect, useState } from 'react'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { supabase } from './lib/supabase'
import { Login } from './pages/Login'
import { Cadastro } from './pages/Cadastro'
import { EsqueceuSenha } from './pages/EsqueceuSenha'
import { Dashboard } from './pages/Dashboard'
import { Clubes } from './pages/Clubes'

function RequireSession() {
  const [signedIn, setSignedIn] = useState<boolean | null>(null)

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSignedIn(Boolean(session))
    })

    return () => subscription.unsubscribe()
  }, [])

  if (signedIn === null) return <p className="p-6" role="status">Verificando sessão…</p>
  return signedIn ? <Outlet /> : <Navigate to="/login" replace />
}

export default function AccountRoutes() {
  return (
    <Routes>
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/login" element={<Login />} />
      <Route path="/esqueceu-senha" element={<EsqueceuSenha />} />
      <Route element={<RequireSession />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/clubes" element={<Clubes />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
