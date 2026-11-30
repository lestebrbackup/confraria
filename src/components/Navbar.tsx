import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Home, Calendar, Users, Bell, ShieldAlert } from 'lucide-react'
import { Logo } from './Logo'

export function Navbar() {
  const location = useLocation()
  const [open, setOpen] = useState(false)

  const navItems = [
    { href: '/', icon: Home, label: 'Início' },
    { href: '/clubes', icon: Users, label: 'Clubes' },
    { href: '/eventos', icon: Calendar, label: 'Eventos' },
    { href: '/convidados', icon: Users, label: 'Convidados' },
    { href: '/dashboard', icon: ShieldAlert, label: 'Dashboard' },
  ]

  return (
    <nav className="fixed top-0 left-0 z-50 w-full glass border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <Logo size="md" showText />
          </div>
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = location.pathname === item.href || location.pathname.startsWith(item.href + '/')
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all ${
                    isActive
                      ? 'bg-navy/5 text-navy border border-navy/10 shadow-sm'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-navy hover:shadow-sm'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className={isActive ? 'font-semibold' : 'font-normal'}>{item.label}</span>
                </Link>
              )
            })}
          </div>
          <button className="md:hidden p-2.5 text-navy rounded-xl hover:bg-gray-50 transition-colors" onClick={() => setOpen(!open)}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden glass border-b border-gray-100 shadow-xl">
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-navy rounded-xl block transition-colors"
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

import { useState } from 'react'