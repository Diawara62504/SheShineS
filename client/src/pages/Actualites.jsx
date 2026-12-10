import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { marquerActualitesVues } from '../components/Navbar.jsx'
import { fmtDate } from '../components/SessionTicket.jsx'
import { api, getToken, EXEMPLE_ACTUALITES } from '../hooks/useApi.js'

const TYPES = {
  annonce_formatrice: 'Annonce formatrice',
  absence_etudiante: 'Absence — étudiante',
  info_club: 'Info club',
  info_tech: 'Info tech',
  video: 'Vidéo',
}

function dateAffichee(iso) {
  if (!iso) return ''
  const d = fmtDate(iso)
  return `${d.jour} ${d.mois} ${d.annee} · ${d.heure}`
}

function dateCourte(iso) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function Actualites() {
  const [actus, setActus] = useState(EXEMPLE_ACTUALITES)
  const [filtre, setFiltre] = useState('toutes')
  const [horsLigne, setHorsLigne] = useState(false)
  const [info, setInfo] = useState('')
  const [erreur, setErreur] = useState('')
  const [formA, setFormA] = useState({ nom: '', message: '', date: '' })
  const [formB, setFormB] = useState({ nom: '', raison: '', date: '' })
  const connecte = !!getToken()

  useEffect(() => {
    api('/actualites').then((d) => { if (Array.isArray(d) && d.length) setActus(d) }).catch(() => setHorsLigne(true))
    // Visite des actualités : les nouveautés sont marquées comme vues,
    // la cloche de notification s'efface pour la prochaine visite.
    marquerActualitesVues()
  }, [])

  async function publier(e, corps) {
    e.preventDefault()
    setInfo('')
    setErreur('')
    try {
      const cree = await api('/actualites', { method: 'POST', auth: true, body: corps })
      setActus((a) => [cree, ...a])
      setInfo('Publié — visible par toutes les membres du club.')
    } catch {
      // Sans serveur ou sans connexion : on l'ajoute localement, en démo hors-ligne.
      setActus((a) => [{ _id: `local-${Date.now()}`, ...corps, createdAt: new Date().toISOString(), horsLigne: true }, ...a])
      setInfo('Enregistré localement (démo hors-ligne) — connecte-toi et vérifie que le serveur est joignable pour que toutes les membres le voient.')
    }
  }

  const publierAnnonce = (e) => {
    publier(e, { type: 'annonce_formatrice', auteur: formA.nom, role: 'formatrice', message: formA.message, dateConcernee: formA.date || undefined })
    setFormA({ nom: '', message: '', date: '' })
  }
  const publierAbsence = (e) => {
    publier(e, { type: 'absence_etudiante', auteur: formB.nom, role: 'etudiante', message: `Absence le ${formB.date ? dateCourte(formB.date) : 'date à confirmer'}`, raison: formB.raison, dateConcernee: formB.date || undefined })
    setFormB({ nom: '', raison: '', date: '' })
  }

  const filtrees = filtre === 'toutes' ? actus : actus.filter((a) => a.type === filtre)
  // Les plus récentes d'abord (le serveur trie déjà par date décroissante).
  const triees = [...filtrees].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
  // « Nouveau » : publié il y a moins de 7 jours.
  const estNouveau = (iso) => {
    if (!iso) return false
    return (Date.now() - new Date(iso).getTime()) < 7 * 24 * 60 * 60 * 1000
  }
  const ORDRE_SECTIONS = ['annonce_formatrice', 'absence_etudiante', 'info_club', 'info_tech', 'video']
  const sections = filtre === 'toutes'
    ? ORDRE_SECTIONS.map((t) => ({ type: t, items: triees.filter((a) => a.type === t) })).filter((s) => s.items.length)
    : [{ type: filtre, items: triees }]

  const carteActu = (a) => (
    <article key={a._id} className="carte-valeur panneau">
      <span className="pastille">{TYPES[a.type] || a.type}</span>
      {estNouveau(a.createdAt) && <span className="pastille-nouveau" style={{ marginLeft: 8 }}>✦ Nouveau</span>}
      {a.horsLigne && <span className="pastille" style={{ marginLeft: 8 }}>démo hors-ligne</span>}
      {a.titre && <h3 style={{ marginTop: 10 }}>{a.titre}</h3>}
      {a.type === 'video' && (
        <p style={{ fontSize: '1.6rem', margin: '8px 0' }}>▶ Courte vidéo — à venir</p>
      )}
      <p style={{ marginBottom: 6 }}>{a.message}</p>
      {a.raison && <p style={{ marginBottom: 6 }}><strong>Raison :</strong> {a.raison}</p>}
      {a.url ? <p><a href={a.url} target="_blank" rel="noreferrer">Voir la vidéo →</a></p> : null}
      <p style={{ fontSize: '.85rem', margin: 0 }}>
        Par {a.auteur} · {dateAffichee(a.createdAt)}
        {a.dateConcernee ? ` · Concerne le ${dateCourte(a.dateConcernee)}` : ''}
      </p>
    </article>
  )

  return (
    <div className="wrap">
      <section className="section">
        <Reveal><p className="kicker">Actualités du club</p>
        <h1>Tout ce qui se passe, <span className="surligne">pour toutes.</span></h1>
        <p className="lead">Les annonces des formatrices, les absences signalées, les infos du club, les infos informatiques et les courtes vidéos — tout est visible ici, par toutes les membres.</p></Reveal>
        {horsLigne && <p className="alerte info">Actualités affichées hors-ligne (exemples de démonstration) — le serveur n’est pas joignable pour le moment.</p>}
        {info && <p className="alerte ok">{info}</p>}
        {erreur && <p className="alerte erreur">{erreur}</p>}

        <div className="onglets" role="tablist" aria-label="Filtrer les actualités">
          {['toutes', ...Object.keys(TYPES)].map((t) => (
            <button key={t} type="button" className={`onglet${filtre === t ? ' actif' : ''}`} onClick={() => setFiltre(t)}>
              {t === 'toutes' ? 'Toutes' : TYPES[t]}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gap: 14 }}>
          {sections.map((s) => (
            <div key={s.type}>
              {filtre === 'toutes' && <h2 style={{ fontSize: '1.4rem', margin: '10px 0 12px' }}>{TYPES[s.type]}</h2>}
              <div style={{ display: 'grid', gap: 14 }}>{s.items.map(carteActu)}</div>
            </div>
          ))}
          {!filtrees.length && <p className="alerte info">Aucune actualité dans cette catégorie pour le moment.</p>}
        </div>
      </section>

      <section className="section">
        <Reveal><h2>Signaler quelque chose</h2>
        <p>Une formatrice absente laisse un message, une étudiante qui ne peut pas venir enregistre son absence — tout le club le voit ici, pour la bonne marche du club.</p></Reveal>
        {!connecte && <p className="alerte info">Tu n’es pas connectée : tes messages seront enregistrés localement en démonstration. <Link to="/connexion">Se connecter →</Link></p>}
        <div className="grille">
          <form className="form" onSubmit={publierAnnonce}>
            <h3>Formatrice — laisser un message</h3>
            <div className="champ"><label>Ton nom</label><input required value={formA.nom} onChange={(e) => setFormA({ ...formA, nom: e.target.value })} placeholder="Ex. Mariama Telly Bah" /></div>
            <div className="champ"><label>Message pour le club</label><textarea required rows={3} value={formA.message} onChange={(e) => setFormA({ ...formA, message: e.target.value })} placeholder="Ex. Je ne serai pas présente à la session de mercredi, la session est reportée." /></div>
            <div className="champ"><label>Date concernée</label><input type="date" value={formA.date} onChange={(e) => setFormA({ ...formA, date: e.target.value })} /></div>
            <button className="btn" type="submit">Publier l’annonce →</button>
          </form>
          <form className="form" onSubmit={publierAbsence}>
            <h3>Étudiante — enregistrer mon absence</h3>
            <div className="champ"><label>Ton nom</label><input required value={formB.nom} onChange={(e) => setFormB({ ...formB, nom: e.target.value })} placeholder="Ex. Aïcha, L1" /></div>
            <div className="champ"><label>Raison de l’absence</label><textarea required rows={3} value={formB.raison} onChange={(e) => setFormB({ ...formB, raison: e.target.value })} placeholder="Ex. Cours à l’université qui se prolonge, transport, santé…" /></div>
            <div className="champ"><label>Date concernée</label><input type="date" value={formB.date} onChange={(e) => setFormB({ ...formB, date: e.target.value })} /></div>
            <button className="btn" type="submit">Enregistrer mon absence →</button>
          </form>
        </div>
      </section>
    </div>
  )
}
