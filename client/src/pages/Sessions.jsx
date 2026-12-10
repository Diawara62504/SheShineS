import { useEffect, useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import SessionTicket from '../components/SessionTicket.jsx'
import { api, EXEMPLE_SESSIONS } from '../hooks/useApi.js'

export default function Sessions() {
  const [sessions, setSessions] = useState(EXEMPLE_SESSIONS)
  const [horsLigne, setHorsLigne] = useState(false)
  useEffect(() => {
    api('/sessions').then((d) => { if (Array.isArray(d) && d.length) setSessions(d) }).catch(() => setHorsLigne(true))
  }, [])
  return (
    <div className="wrap">
      <section className="section">
        <Reveal><p className="kicker">Sessions prévues</p>
        <h1>Le calendrier <span className="surligne">du tronc commun.</span></h1>
        <p className="lead">Lundi, mardi et mercredi, 17h00 – 18h30. Lundi : Développement. Mardi : English Club. Mercredi : Réseaux &amp; Sécurité. Avant février 2027, lundis et mercredis en tronc commun.</p></Reveal>
        {horsLigne && <p className="alerte info">Calendrier affiché hors-ligne (données du programme adopté) — le serveur n’est pas joignable pour le moment.</p>}
        <div style={{ display: 'grid', gap: 14 }}>
          {sessions.map((s, i) => <Reveal key={s._id} delay={Math.min(i, 5) * 70}><SessionTicket s={s} /></Reveal>)}
        </div>
        <p style={{ marginTop: 18 }}>Pour participer, il faut être membre du club. <a href="/inscription">S’inscrire gratuitement →</a></p>
      </section>
    </div>
  )
}
