import { useEffect, useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import { api, getUser } from '../hooks/useApi.js'

export default function Admin() {
  const user = getUser()
  const [stats, setStats] = useState(null)
  const [inscriptions, setInscriptions] = useState([])
  const [note, setNote] = useState('')
  const [formActu, setFormActu] = useState({ titre: '', type: 'info_club', message: '', url: '' })
  const [actuMsg, setActuMsg] = useState('')
  useEffect(() => {
    api('/admin/statistiques', { auth: true }).then(setStats).catch(() => setNote('Statistiques indisponibles — serveur non joignable (données de démonstration).'))
    api('/inscriptions', { auth: true }).then((d) => { if (Array.isArray(d)) setInscriptions(d) }).catch(() => {})
  }, [])
  const valider = async (id, acceptee) => {
    try { await api(`/inscriptions/${id}/valider`, { method: 'PUT', auth: true, body: { acceptee } }); setInscriptions(inscriptions.filter((i) => i._id !== id)) }
    catch { setNote('Serveur indisponible — validation non enregistrée.') }
  }
  // Publier une actualité : elle apparaît dans l'onglet Actualités et comme
  // notification (cloche) pour toutes les membres du club.
  const publierActu = async (e) => {
    e.preventDefault()
    setActuMsg('')
    try {
      await api('/actualites', { method: 'POST', auth: true, body: { ...formActu, auteur: user?.pseudonyme || 'Admin', role: 'admin' } })
      setActuMsg('Actualité publiée — visible par toutes les membres, avec une notification.')
      setFormActu({ titre: '', type: 'info_club', message: '', url: '' })
    } catch (err) { setActuMsg(err.message || 'Publication impossible — vérifie que le serveur est joignable.') }
  }
  if (user?.role !== 'admin') return <div className="wrap"><section className="section"><p className="alerte erreur">Cette page est réservée aux administratrices du club.</p></section></div>
  return (
    <div className="wrap">
      <section className="section">
        <Reveal><p className="kicker">Administration</p>
        <h1>Tableau de bord</h1>
        {note && <p className="alerte info">{note}</p>}</Reveal>
        <div className="grille">
          <article className="carte-valeur"><h3>Membres actives</h3><p style={{ fontFamily: 'var(--serif)', fontSize: '2rem' }}>{stats?.membres ?? '—'}</p></article>
          <article className="carte-valeur"><h3>Sessions</h3><p style={{ fontFamily: 'var(--serif)', fontSize: '2rem' }}>{stats?.sessions ?? '—'}</p></article>
          <article className="carte-valeur"><h3>Supports</h3><p style={{ fontFamily: 'var(--serif)', fontSize: '2rem' }}>{stats?.supports ?? '—'}</p></article>
          <article className="carte-valeur"><h3>Questions ouvertes</h3><p style={{ fontFamily: 'var(--serif)', fontSize: '2rem' }}>{stats?.questionsOuvertes ?? '—'}</p></article>
        </div>
      </section>
      <section className="section">
        <Reveal><h2>Inscriptions à valider</h2>
        {!inscriptions.length && <p className="alerte info">Aucune demande en attente pour le moment.</p>}
        {inscriptions.map((i) => (
          <article className="ticket" key={i._id} style={{ marginBottom: 12 }}>
            <div className="jour">✦</div>
            <div><h3 style={{ marginBottom: 4 }}>{i.nomComplet}</h3><p style={{ margin: 0 }}>{i.niveauLicence} · {i.departement} · Pôle : {i.pole}<br />WhatsApp : {i.telephoneWhatsApp}{i.email ? ` · ${i.email}` : ''}<br />{i.motivation || ''}</p></div>
            <div style={{ display: 'flex', gap: 8 }}><button className="btn" onClick={() => valider(i._id, true)}>Accepter</button><button className="btn secondaire" onClick={() => valider(i._id, false)}>Refuser</button></div>
          </article>
        ))}</Reveal>
        <p>Gestion des sessions et des supports : créer une session ou déposer un support se fait via l’API (<code>POST /api/sessions</code>, <code>POST /api/supports</code>) — formulaires d’admin complets à brancher en V1.1.</p>
      </section>
      <section className="section">
        <Reveal><h2>Publier une actualité</h2>
        <p>Une info à passer au club ? Elle apparaît dans l’onglet Actualités et comme notification (cloche) pour toutes les membres inscrites.</p></Reveal>
        {actuMsg && <p className="alerte ok">{actuMsg}</p>}
        <form className="form" onSubmit={publierActu}>
          <div className="champ"><label>Titre</label><input required value={formActu.titre} onChange={(e) => setFormActu({ ...formActu, titre: e.target.value })} placeholder="Ex. Session de mercredi reportée" /></div>
          <div className="champ"><label>Catégorie</label><select value={formActu.type} onChange={(e) => setFormActu({ ...formActu, type: e.target.value })}>
            <option value="info_club">Info club</option>
            <option value="annonce_formatrice">Annonce formatrice</option>
            <option value="absence_etudiante">Absence — étudiante</option>
            <option value="info_tech">Info tech</option>
            <option value="video">Vidéo</option>
          </select></div>
          <div className="champ"><label>Message</label><textarea required rows={3} value={formActu.message} onChange={(e) => setFormActu({ ...formActu, message: e.target.value })} placeholder="Ton message pour toutes les membres…" /></div>
          <div className="champ"><label>Lien vidéo (facultatif, pour une courte vidéo)</label><input value={formActu.url} onChange={(e) => setFormActu({ ...formActu, url: e.target.value })} placeholder="https://…" /></div>
          <button className="btn" type="submit">Publier dans Actualités →</button>
        </form>
      </section>
    </div>
  )
}
