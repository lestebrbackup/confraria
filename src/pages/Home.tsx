import { useState } from 'react'
import { ArrowRight, Bell, CalendarDays, MapPin, Menu, UserRound, UsersRound, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import './home.css'

const base = import.meta.env.BASE_URL
const features = [
  { title: 'Eventos', text: 'Agenda de encontros e confraternizações', icon: CalendarDays, id: 'eventos' },
  { title: 'Clubes', text: 'Conheça os 13 clubes da Confraria', icon: UsersRound },
  { title: 'Associados', text: 'Uma área exclusiva para membros', icon: UserRound },
  { title: 'Comunicados', text: 'Avisos e novidades da Confraria', icon: Bell },
]
const clubs = [
  'Country', 'Espanhol', 'AABB', 'Central', 'Humaitá', 'Fonseca', 'ICB',
  'Naval', 'Rio Cricket', 'Sailing', 'Gragoatá', 'Canto do Rio', 'Jurujuba',
]
const experiences = [
  ['Vela', 'vela'], ['Esporte na praia', 'esporte'],
  ['Confraternizações', 'encontros'], ['Música ao vivo', 'musica'],
]
const navigation = [['Início', 'inicio'], ['Sobre', 'sobre'], ['Clubes', 'clubes'], ['Eventos', 'eventos']]

export function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="acn" id="inicio">
      <header className="acn-header">
        <div className="acn-wrap acn-nav">
          <a className="acn-brand" href="#inicio" aria-label="Confraria ACN, início">
            <img src={base + 'logo.png'} alt="" width="64" height="64" />
            <span>Confraria <strong>ACN</strong></span>
          </a>
          <button type="button" className="acn-menu" aria-expanded={menuOpen} aria-controls="acn-links"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
          <nav id="acn-links" className={menuOpen ? 'acn-links is-open' : 'acn-links'} aria-label="Navegação principal">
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
          <p className="acn-location"><MapPin size={16} aria-hidden="true" /> Niterói, Rio de Janeiro</p>
          <h1 id="acn-title">Confraria <em>ACN</em></h1>
          <p className="acn-lead">União, amizade e experiências nos 13 clubes de Niterói.</p>
          <p className="acn-intro">Um espaço para acompanhar encontros, conhecer os clubes e acessar a área de associados.</p>
          <div className="acn-actions">
            <Link className="acn-btn acn-gold" to="/login">Começar agora <ArrowRight size={19} aria-hidden="true" /></Link>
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
        <h2 id="acn-clubs-title">Clubes de Niterói</h2>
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
          <h2 id="acn-join-title">Faça parte da Confraria ACN</h2>
          <p>Entre para acessar a área de associados.</p>
        </div>
        <Link className="acn-btn acn-gold" to="/login">Acessar minha conta <ArrowRight size={19} aria-hidden="true" /></Link>
      </section>

      <footer className="acn-footer">
        <div className="acn-wrap">
          <span>Confraria ACN · Niterói, RJ</span>
          <a href="#inicio">Voltar ao início ↑</a>
        </div>
      </footer>
    </div>
  )
}
