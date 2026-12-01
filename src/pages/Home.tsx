  return (
    <div className="acn" id="inicio">
      <header className="acn-header">
        <div className="acn-wrap acn-nav">
          <a className="acn-brand" href="#inicio" aria-label="Confraria ACN, início">
            <img src={base + 'logo.png'} alt="" width="64" height="64" />
            <span>Confraria <strong>ACN</strong></span>
          </a>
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
        <ul className="acn-club-list" aria-label="Clubes participantes">
          {clubs.map(club => (
            <li className="acn-club-card" key={club.slug}>
              <div className="acn-club-emblem" aria-hidden="true">
                <span>{club.initials}</span>
                {club.logo && (
                  <img src={base + club.logo} alt="" width="128" height="96" loading="lazy"
                    referrerPolicy="no-referrer" onError={event => { event.currentTarget.hidden = true }} />
                )}
              </div>
              <h3>{club.name}</h3>
              <p>{club.neighborhood}</p>
              <a href={club.mapUrl} aria-label={'Ver localização de ' + club.name}>
                <MapPin size={15} aria-hidden="true" /> Localização
              </a>
            </li>
          ))}
        </ul>
        <div className="acn-gallery">
          {experiences.map(([label, file]) => (
            <figure key={file}>
              <img src={base + 'confraria/' + file + '.jpg'} alt="" loading="lazy" width="600" height="400" />
              <figcaption>{label}</figcaption>
            </figure>
          ))}
        </div>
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
          <a href="#inicio">Voltar ao in&#237;cio &uarr;</a>
        </div>
      </footer>
    </div>
  )
}
import { ArrowRight, Bell, CalendarDays, MapPin, UserRound, UsersRound } from 'lucide-react'
import { ArrowRight, Bell, CalendarDays, Home, MapPin, UserRound, UsersRound } from 'lucide-react'
import { ArrowRight, Bell, CalendarDays, Home as HomeIcon, MapPin, UserRound, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import clubs from './landing-clubs.json'
import './home.css'

const base = import.meta.env.BASE_URL
const features = [
  { title: 'Eventos', text: 'Agenda de encontros e confraternizações', icon: CalendarDays, id: 'eventos' },
  { title: 'Clubes', text: 'Conheça os 13 clubes da Confraria', icon: UsersRound },
  { title: 'Associados', text: 'Uma área exclusiva para membros', icon: UserRound },
  { title: 'Comunicados', text: 'Avisos e novidades da Confraria', icon: Bell },
]
const experiences = [
  ['Vela', 'vela'], ['Esporte na praia', 'esporte'],
  ['Confraternizações', 'encontros'], ['Música ao vivo', 'musica'],
]

export function Home() {
  return (
    <div className="acn" id="inicio">
      <header className="acn-header">
        <div className="acn-wrap acn-nav">
          <a className="acn-brand" href="#inicio" aria-label="Confraria ACN, início">
            <img src={base + 'logo.png'} alt="" width="64" height="64" />
            <span>Confraria <strong>ACN</strong></span>
          </a>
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
        <ul className="acn-club-list" aria-label="Clubes participantes">
          {clubs.map(club => (
            <li className="acn-club-card" key={club.slug}>
              <div className="acn-club-emblem" aria-hidden="true">
                <span>{club.initials}</span>
                {club.logo && (
                  <img src={base + club.logo} alt="" width="128" height="96" loading="lazy"
                    referrerPolicy="no-referrer" onError={event => { event.currentTarget.hidden = true }} />
                )}
              </div>
              <h3>{club.name}</h3>
              <p>{club.neighborhood}</p>
              <a href={club.mapUrl} aria-label={'Ver localização de ' + club.name}>
                <MapPin size={15} aria-hidden="true" /> Localização
              </a>
            </li>
          ))}
        </ul>
        <div className="acn-gallery">
          {experiences.map(([label, file]) => (
            <figure key={file}>
              <img src={base + 'confraria/' + file + '.jpg'} alt="" loading="lazy" width="600" height="400" />
              <figcaption>{label}</figcaption>
            </figure>
          ))}
        </div>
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
          <a href="#inicio">Voltar ao in&#237;cio &uarr;</a>
        </div>
      </footer>

      <nav className="acn-mobile-nav" aria-label="Navegação principal">
        <a href="#inicio"><HomeIcon aria-hidden="true" /> Início</a>
        <a href="#clubes"><UsersRound aria-hidden="true" /> Clubes</a>
        <a href="#eventos"><CalendarDays aria-hidden="true" /> Eventos</a>
        <Link to="/login"><UserRound aria-hidden="true" /> Entrar</Link>
      </nav>
    </div>
  )
}
