import { Calendar, Users, ShieldCheck, Award } from 'lucide-react'
import { Link } from 'react-router-dom'

const stats = [
  { label: 'Clubes', value: '0', icon: Users },
  { label: 'Eventos', value: '0', icon: Calendar },
  { label: 'Convidados', value: '0', icon: Award },
  { label: 'Check-ins', value: '0', icon: ShieldCheck },
]

export function Home() {
  return (
    <div className="min-h-screen bg-cream">
      <section className="py-20 px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-navy mb-6">
          Confraria ACN
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
          Plataforma de gestão de confrarias, clubes, eventos e convidados.
          Substitua listas em papel por uma solução digital segura e moderna.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/login" className="px-8 py-4 bg-navy text-white rounded-xl font-semibold hover:bg-navy/90 transition-colors">
            Começar agora
          </Link>
        </div>
      </section>

      <section className="py-16 px-4 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="p-6 rounded-xl bg-navy/5 border border-navy/10">
              <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center mb-4">
                <stat.icon className="w-6 h-6 text-gold" />
              </div>
              <h3 className="text-2xl font-bold text-navy">{stat.value}</h3>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-8">Recursos</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm">
              <h3 className="text-lg font-semibold text-navy mb-3">Gestão de Clubes</h3>
              <p className="text-gray-600 text-sm">Cadastre clubes com logotipo, endereço e responsáveis.</p>
            </div>
            <div className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm">
              <h3 className="text-lg font-semibold text-navy mb-3">Eventos</h3>
              <p className="text-gray-600 text-sm">Crie eventos gerais ou privados com banners e capacidade.</p>
            </div>
            <div className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm">
              <h3 className="text-lg font-semibold text-navy mb-3">Convidados</h3>
              <p className="text-gray-600 text-sm">Envie convites individuais com QR Code de check-in.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}