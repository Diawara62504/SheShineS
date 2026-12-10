import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import SessionTicket from '../components/SessionTicket.jsx'
import { api, getUser, setUser, EXEMPLE_SESSIONS, EXEMPLE_SUPPORTS } from '../hooks/useApi.js'

export default function EspaceMembre() {
  const user = getUser()
  const [sessions, setSessions] = useState(EXEMPLE_SESSIONS.slice(0, 3))
  const [profil, setProfil] = useState({ telephoneWhatsApp: user?.telephoneWhatsApp || '', niveauLicence: user?.niveauLicence || 'L1', pole: user?.pole || 'Développement', departement: user?.departement || 'Informatique', motivation: user?.motivation || '' })
  const [profilMsg, setProfilMsg] = useState(null)
  const [profilEnvoi, setProfilEnvoi] = useState(false)
  const [mdp, setMdp] = useState({ actuel: '', nouveau: '', confirmation: '' })
  const [mdpMsg, setMdpMsg] = useState(null)
  const [mdpEnvoi, setMdpEnvoi] = useState(false)
  useEffect(() => { api('/sessions', { auth: true }).then((d) => { if (Array.isArray(d) && d.length) setSessions(d.slice(0, 3)) }).catch(() => {}) }, [])
  useEffect(() => { api('/auth/moi', { auth: true }).then((d) => { if (d?.pseudonyme) { setUser(d); setProfil({ telephoneWhatsApp: d.telephoneWhatsApp || '', niveauLicence: d.niveauLicence || 'L1', pole: d.pole || 'Développement', departement: d.departement || 'Informatique', motivation: d.motivation || '' }) } }).catch(() => {}) }, [])
  const majProfil = async (e) => {
    e.preventDefault()
    setProfilMsg(null); setProfilEnvoi(true)
    try {
      const d = await api('/auth/moi', { method: 'PUT', auth: true, body: profil })
      if (d.user) setUser(d.user)
      setProfilMsg({ type: 'ok', texte: d.message || 'Tes informations ont été mises à jour.' })
    } catch (err) { setProfilMsg({ type: 'erreur', texte: err.message || 'Mise à jour impossible.' }) }
    finally { setProfilEnvoi(false) }
  }
  const changerMdp = async (e) => {
    e.preventDefault()
    setMdpMsg(null)
    if (mdp.nouveau !== mdp.confirmation) { setMdpMsg({ type: 'erreur', texte: 'Le nouveau mot de passe et sa confirmation ne correspondent pas.' }); return }
    if (mdp.nouveau.length < 8) { setMdpMsg({ type: 'erreur', texte: 'Le nouveau mot de passe doit contenir au moins 8 caractères.' }); return }
    setMdpEnvoi(true)
    try {
      const d = await api('/auth/mot-de-passe', { method: 'POST', auth: true, body: { motDePasseActuel: mdp.actuel, nouveauMotDePasse: mdp.nouveau } })
      setMdpMsg({ type: 'ok', texte: d.message || 'Mot de passe changé.' })
      setMdp({ actuel: '', nouveau: '', confirmation: '' })
    } catch (err) { setMdpMsg({ type: 'erreur', texte: err.message || 'Changement impossible. Vérifie ton mot de passe actuel.' }) }
    finally { setMdpEnvoi(false) }
  }
  return (
    <div className="wrap">
      <section className="section">
        <Reveal><p className="kicker">Mon espace</p>
        <h1>Bonjour, {user?.pseudonyme || 'membre'} ✦</h1>
        <p className="lead">Ton carnet de progression, tes prochaines sessions et tes supports — tout est ici.</p></Reveal>
        <div className="grille">
          <article className="carte-valeur"><h3>Ton parcours</h3><p>Niveau : <strong>{user?.niveauLicence || '—'}</strong><br />Pôle : <strong>{user?.pole || '—'}</strong><br />Téléphone : <strong>{user?.telephoneWhatsApp || 'à compléter'}</strong><br />Statut : <strong>{user?.statut || 'actif'}</strong></p><p>Ton carnet de progression suit tes sessions, tes exercices et ce que tu transmets à ton tour.</p></article>
          <article className="carte-valeur"><h3>Prochaine étape</h3><p>Découvrir → Comprendre → Pratiquer → Réaliser → Transmettre.</p><p><Link className="btn" to="/supports">Voir les supports →</Link></p></article>
          <article className="carte-valeur"><h3>English Club</h3><p>Tous les mardis, 17h00 – 18h30. Tous niveaux. Formatrice à confirmer. Session 1 : <em>How to Introduce Yourself</em> (8 décembre 2026).</p></article>
        </div>
      </section>
      <section className="section">
        <Reveal><h2>Prochaines sessions</h2></Reveal>
        <div style={{ display: 'grid', gap: 14 }}>{sessions.map((s, i) => <Reveal key={s._id} delay={i * 80}><SessionTicket s={s} /></Reveal>)}</div>
      </section>
      <section className="section">
        <Reveal><h2>Supports récents</h2>
        <p>{EXEMPLE_SUPPORTS.map((s) => s.titre).join(' · ')}</p>
        <p><Link className="btn secondaire" to="/supports">Tous les supports →</Link></p></Reveal>
      </section>
      <section className="section">
        <Reveal><h2>Modifier mes informations</h2>
        <p>Complète ou corrige tes informations — elles sont visibles par les administratrices uniquement pour ton nom complet et ton téléphone.</p></Reveal>
        <form className="form" onSubmit={majProfil}>
          {profilMsg && <p className={`alerte ${profilMsg.type}`}>{profilMsg.texte}</p>}
          <div className="champ"><label>Téléphone WhatsApp</label><input type="tel" value={profil.telephoneWhatsApp} onChange={(e) => setProfil({ ...profil, telephoneWhatsApp: e.target.value })} placeholder="Ex. +224 6xx xx xx xx" /></div>
          <div className="champ"><label>Niveau / Licence</label><select value={profil.niveauLicence} onChange={(e) => setProfil({ ...profil, niveauLicence: e.target.value })}>{['L1', 'L2', 'L3'].map((n) => <option key={n}>{n}</option>)}</select></div>
          <div className="champ"><label>Pôle</label><select value={profil.pole} onChange={(e) => setProfil({ ...profil, pole: e.target.value })}>{['Développement', 'Réseaux & Sécurité'].map((p) => <option key={p}>{p}</option>)}</select></div>
          <div className="champ"><label>Département</label><input value={profil.departement} onChange={(e) => setProfil({ ...profil, departement: e.target.value })} /></div>
          <div className="champ"><label>Pourquoi tu as rejoint SheShineS ?</label><textarea rows={3} value={profil.motivation} onChange={(e) => setProfil({ ...profil, motivation: e.target.value })} placeholder="En quelques phrases…" /></div>
          <button className="btn" type="submit" disabled={profilEnvoi}>{profilEnvoi ? 'Enregistrement…' : 'Enregistrer mes informations →'}</button>
        </form>
      </section>
      <section className="section">
        <Reveal><h2>Changer mon mot de passe</h2>
        <p>Tu as reçu le mot de passe temporaire 12345678 ? Change-le ici, avec un mot de passe à toi, d’au moins 8 caractères.</p></Reveal>
        <form className="form" onSubmit={changerMdp}>
          {mdpMsg && <p className={`alerte ${mdpMsg.type}`}>{mdpMsg.texte}</p>}
          <div className="champ"><label>Mot de passe actuel *</label><input required type="password" value={mdp.actuel} onChange={(e) => setMdp({ ...mdp, actuel: e.target.value })} placeholder="Ton mot de passe actuel" /></div>
          <div className="champ"><label>Nouveau mot de passe *</label><input required type="password" minLength={8} value={mdp.nouveau} onChange={(e) => setMdp({ ...mdp, nouveau: e.target.value })} placeholder="8 caractères minimum" /></div>
          <div className="champ"><label>Confirmer le nouveau mot de passe *</label><input required type="password" minLength={8} value={mdp.confirmation} onChange={(e) => setMdp({ ...mdp, confirmation: e.target.value })} placeholder="Retape le nouveau mot de passe" /></div>
          <button className="btn" type="submit" disabled={mdpEnvoi}>{mdpEnvoi ? 'Changement…' : 'Changer mon mot de passe →'}</button>
        </form>
      </section>
    </div>
  )
}
