import { Bell, BellOff } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { contarNaoLidas, listarNotificacoes, marcarNotificacaoLida } from '../lib/notificacoes'
import { useTheme, ThemeProvider } from './ThemeProvider'

interface NotificationItem {
  id: string
  tipo: string
  titulo: string
  mensagem: string
  lida: boolean
  criado_em: string
}

export function NotificationBell() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const { theme, toggleTheme } = useTheme()

  const carregar = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    setLoading(true)
    const [notifs, count] = await Promise.all([
      listarNotificacoes(user.id),
      contarNaoLidas(user.id),
    ])
    setNotifications(notifs)
    setUnreadCount(count)
    setLoading(false)
  }

  const handleLida = async (id: string) => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    await marcarNotificacaoLida(id, user.id)
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, lida: true } : n)))
    setUnreadCount((prev) => Math.max(0, prev - 1))
  }

  return (
    <div className="relative">
      <button
        onClick={() => {
          setOpen(!open)
          if (open === false) carregar()
        }}
        className="relative p-2 text-navy/60 hover:text-gold transition-colors rounded-xl hover:bg-gray-50"
        aria-label="Notificações"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-gold rounded-full border-2 border-cream"></span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-12 w-80 bg-white border border-gray-200 rounded-2xl shadow-xl z-50 mt-2 animate-in fade-in slide-in-from-right-2 duration-200">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-navy">Notificações</h3>
            <button
              onClick={() => {
                setOpen(false)
                toggleTheme()
              }}
              className="text-xs text-gold hover:text-navy/80"
            >
              {theme === 'light' ? 'Modo escuro' : 'Modo claro'}
            </button>
          </div>
          <div className="p-3 space-y-2 max-h-96 overflow-y-auto">
            {loading ? (
              <div className="text-center py-4 text-gray-400 text-sm">Carregando...</div>
            ) : notifications.length === 0 ? (
              <div className="text-center py-4 text-gray-400 text-sm">Sem notificações</div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => handleLida(n.id)}
                  className={`p-3 rounded-xl cursor-pointer transition-colors ${
                    !n.lida ? 'bg-gold/5 border border-gold/20' : 'bg-gray-50/50 border border-transparent'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-semibold text-navy">{n.titulo}</span>
                    <span className="text-xs text-gray-400">{new Date(n.criado_em).toLocaleString('pt-BR')}</span>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2">{n.mensagem}</p>
                </div>
              ))
            )}
          </div>
          <div className="p-3 border-t border-gray-100">
            <Link to="/dashboard" className="block text-center text-sm text-gold font-medium hover:bg-gray-50 rounded-xl">
              Ver todas as notificações
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}