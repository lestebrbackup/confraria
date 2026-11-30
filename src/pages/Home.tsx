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
      <section className="py-24 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy/5 to-navy/10 pointer-events-none"></div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-7xl font-bold text-navy mb-6 tracking-tight">
            Confraria ACN
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
            Plataforma de gestão de confrarias, clubes, eventos e convidados. Substitua listas em papel por uma solução digital segura e moderna.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login" className="px-10 py-5 btn-primary text-lg">
              Começar agora
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="card p-8 flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center mb-2">
                <stat.icon className="w-7 h-7 text-gold" />
              </div>
              <h3 className="text-3xl font-bold text-navy">{stat.value}</h3>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-navy mb-3">Recursos</h2>
              <p className="text-gray-600 max-w-lg">Tudo o que você precisa para gerenciar sua confraria com eficiência e estilo.</p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card p-8">
              <div className="w-12 h-12 rounded-xl bg-navy/5 flex items-center justify-center mb-6 text-navy">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-navy mb-3">Gestão de Clubes</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Cadastre clubes com logotipo, endereço e responsáveis.</p>
            </div>
            <div className="card p-8">
              <div className="w-12 h-12 rounded-xl bg-navy/5 flex items-center justify-center mb-6 text-navy">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-navy mb-3">Eventos</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Crie eventos gerais ou privados com banners e capacidade.</p>
            </div>
            <div className="card p-8">
              <div className="w-12 h-12 rounded-xl bg-navy/5 flex items-center justify-center mb-6 text-navy">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-navy mb-3">Convidados</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Envie convites individuais com QR Code de check-in.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}