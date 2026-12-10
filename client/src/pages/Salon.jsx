import { useEffect, useRef, useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import { api, getUser } from '../hooks/useApi.js'

// Salon du club — comme un groupe WhatsApp, réservé aux membres inscrites.
// REST + actualisation toutes les 5 secondes (pas de Socket.io en V1, pour
// la fiabilité). Les messages s'affichent avec le pseudo de l'autrice ; les
// messages de la membre connectée sont à droite, en vert.
export default function Salon() {
  const user = getUser()
  const moi = user?.pseudonyme || ''
  const [messages, setMessages] = useState([])
  const [texte, setTexte] = useState('')
  const [erreur, setErreur] = useState('')
  const [envoi, setEnvoi] = useState(false)
  const bas = useRef(null)

  const charger = async () => {
    try {
      const d = await api('/chat/messages', { auth: true })
      if (Array.isArray(d)) setMessages(d)
    } catch { /* on garde les messages déjà affichés, la prochaine tentative suit */ }
  }

  useEffect(() => {
    charger()
    const t = setInterval(charger, 5000)
    return () => clearInterval(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => { bas.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }) }, [messages])

  const envoyer = async (e) => {
    e.preventDefault()
    const contenu = texte.trim()
    if (!contenu) return
    setEnvoi(true)
    setErreur('')
    try {
      const cree = await api('/chat/messages', { method: 'POST', auth: true, body: { contenu } })
      setMessages((m) => [...m, cree])
      setTexte('')
    } catch (err) { setErreur(err.message || 'Message non envoyé. Réessaie.') }
    finally { setEnvoi(false) }
  }

  const heure = (iso) => {
    try { return new Date(iso).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) } catch { return '' }
  }

  return (
    <div className="wrap">
      <section className="section">
        <Reveal><p className="kicker">Salon du club</p>
        <h1>Le Salon, <span className="surligne">notre groupe à nous.</span></h1>
        <p className="lead">Comme un groupe WhatsApp, mais ici, dans le club : toutes les membres inscrites peuvent écrire, poser une question, partager une astuce — tout le monde voit. Reste bienveillante, comme toujours. ✿</p></Reveal>
        <Reveal>
          <div className="salon">
            <div className="salon-messages" aria-live="polite">
              {!messages.length && <p className="alerte info">Aucun message pour le moment — sois la première à dire bonjour ! ✦</p>}
              {messages.map((m) => {
                const mien = m.auteur === moi
                return (
                  <div key={m._id} className={`salon-msg${mien ? ' mien' : ''}`}>
                    {!mien && <strong className="salon-auteur">{m.auteur}</strong>}
                    <p className="salon-texte">{m.contenu}</p>
                    <span className="salon-heure">{heure(m.createdAt)}</span>
                  </div>
                )
              })}
              <div ref={bas} />
            </div>
            {erreur && <p className="alerte erreur">{erreur}</p>}
            <form className="salon-envoi" onSubmit={envoyer}>
              <input
                value={texte}
                onChange={(e) => setTexte(e.target.value)}
                maxLength={500}
                placeholder="Écris ton message… (500 caractères maximum)"
                aria-label="Écris ton message"
              />
              <button className="btn" type="submit" disabled={envoi || !texte.trim()}>{envoi ? 'Envoi…' : 'Envoyer ✦'}</button>
            </form>
            <p className="salon-compte">{texte.length}/500 caractères</p>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
