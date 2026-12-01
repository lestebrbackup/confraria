export function Home() {
  return (
    <div className="min-h-screen bg-cream relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-navy/5 to-navy/10 pointer-events-none"></div>
      <div className="relative z-10 px-4 sm:px-6 lg:px-8">
        <header className="max-w-7xl mx-auto pt-12 pb-12">
          <div className="text-center mb-16">
            <Logo size="3xl" showText={false} />
            <div className="mt-8 flex items-center justify-center gap-2">
              <span className="text-5xl md:text-7xl font-black text-navy tracking-tighter">Confraria</span>
              <span className="text-5xl md:text-7xl font-black text-navy/60 tracking-tighter">ACN</span>
            </div>
          </div>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
            Plataforma de gestão de confrarias, clubes, eventos e convidados. Acesse sua área para gerenciar tudo digitalmente.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login" className="px-10 py-5 btn-primary text-lg">Acessar sua área</Link>
            <Link to="/cadastro" className="px-10 py-5 bg-white border-2 border-navy text-navy font-bold text-lg hover:bg-navy hover:text-white transition-colors rounded-2xl shadow-lg">Criar conta</Link>
          </div>
        </header>
      </div>
    </div>
  )
}
﻿import { useState } from 'react'
import { ArrowRight, Bell, CalendarDays, MapPin, Menu, UserRound, UsersRound, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import './home.css'

const base = import.meta.env.BASE_URL
const features = [
  { title: 'Eventos', text: 'Agenda de encontros e confraternizaÃ§Ãµes', icon: CalendarDays, id: 'eventos' },
  { title: 'Clubes', text: 'ConheÃ§a os 13 clubes da Confraria', icon: UsersRound },
  { title: 'Associados', text: 'Uma Ã¡rea exclusiva para membros', icon: UserRound },
  { title: 'Comunicados', text: 'Avisos e novidades da Confraria', icon: Bell },
]
const clubs = [
  'Country', 'Espanhol', 'AABB', 'Central', 'HumaitÃ¡', 'Fonseca', 'ICB',
  'Naval', 'Rio Cricket', 'Sailing', 'GragoatÃ¡', 'Canto do Rio', 'Jurujuba',
]
const experiences = [
  ['Vela', 'vela'], ['Esporte na praia', 'esporte'],
  ['ConfraternizaÃ§Ãµes', 'encontros'], ['MÃºsica ao vivo', 'musica'],
]
const navigation = [['InÃ­cio', 'inicio'], ['Sobre', 'sobre'], ['Clubes', 'clubes'], ['Eventos', 'eventos']]

export function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="acn" id="inicio">
      <header className="acn-header">
        <div className="acn-wrap acn-nav">
          <a className="acn-brand" href="#inicio" aria-label="Confraria ACN, inÃ­cio">
            <img src={base + 'logo.png'} alt="" width="64" height="64" />
            <span>Confraria <strong>ACN</strong></span>
          </a>
          <button type="button" className="acn-menu" aria-expanded={menuOpen} aria-controls="acn-links"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
          <nav id="acn-links" className={menuOpen ? 'acn-links is-open' : 'acn-links'} aria-label="NavegaÃ§Ã£o principal">
            {navigation.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <Link className="acn-btn acn-gold acn-login" to="/login" onClick={() => setMenuOpen(false)}>
              <UserRound size={17} aria-hidden="true" /> Entrar
            </Link>
          </nav>
        </div>
      </header>

      <section className="acn-hero" aria-labelledby="acn-title">
        <div className="acn-wrap acn-hero-inner">
          <p className="acn-location"><MapPin size={16} aria-hidden="true" /> NiterÃ³i, Rio de Janeiro</p>
          <h1 id="acn-title">Confraria <em>ACN</em></h1>
          <p className="acn-lead">UniÃ£o, amizade e experiÃªncias nos 13 clubes de NiterÃ³i.</p>
          <p className="acn-intro">Um espaÃ§o para acompanhar encontros, conhecer os clubes e acessar a Ã¡rea de associados.</p>
          <div className="acn-actions">
            <Link className="acn-btn acn-gold" to="/login">ComeÃ§ar agora <ArrowRight size={19} aria-hidden="true" /></Link>
            <a className="acn-btn acn-outline" href="#sobre">Saiba mais</a>
          </div>
        </div>
      </section>

      <section className="acn-wrap acn-features" id="sobre" aria-label="Sobre a Confraria">
        {features.map(({ title, text, icon: Icon, id }) => (
          <div className="acn-feature" key={title} id={id}>
            <Icon size={29} strokeWidth={1.6} aria-hidden="true" />
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
        ))}
      </section>

      <section className="acn-wrap acn-clubs" id="clubes" aria-labelledby="acn-clubs-title">
        <h2 id="acn-clubs-title">Clubes de NiterÃ³i</h2>
        <p>Treze clubes unidos pela amizade, pelo esporte, pela cultura e pelo lazer.</p>
        <div className="acn-gallery">
          {experiences.map(([label, file]) => (
            <figure key={file}>
              <img src={base + 'confraria/' + file + '.jpg'} alt="" loading="lazy" width="600" height="400" />
              <figcaption>{label}</figcaption>
            </figure>
          ))}
        </div>
        <ul className="acn-club-list" aria-label="Clubes participantes">
          {clubs.map(club => <li key={club}>{club}</li>)}
        </ul>
      </section>

      <section className="acn-wrap acn-join" aria-labelledby="acn-join-title">
        <div>
          <h2 id="acn-join-title">FaÃ§a parte da Confraria ACN</h2>
          <p>Entre para acessar a Ã¡rea de associados.</p>
        </div>
        <Link className="acn-btn acn-gold" to="/login">Acessar minha conta <ArrowRight size={19} aria-hidden="true" /></Link>
      </section>

      <footer className="acn-footer">
        <div className="acn-wrap">
          <span>Confraria ACN Â· NiterÃ³i, RJ</span>
          <a href="#inicio">Voltar ao inÃ­cio â†‘</a>
        </div>
      </footer>
    </div>
  )
}
