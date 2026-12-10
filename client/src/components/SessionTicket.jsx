import { Link } from 'react-router-dom'
export function fmtDate(iso) {
  const d = new Date(iso)
  return { jour: d.getDate(), mois: d.toLocaleDateString('fr-FR', { month: 'short' }), annee: d.getFullYear(), heure: d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) }
}
export default function SessionTicket({ s }) {
  const d = fmtDate(s.date)
  return (
    <article className="ticket">
      <div className="jour">{d.jour}<small>{d.mois} {d.annee}</small></div>
      <div>
        <h3 style={{ marginBottom: 4 }}>{s.titre}</h3>
        <p style={{ margin: 0 }}>{s.description}</p>
        <p style={{ margin: '6px 0 0', fontSize: '.9rem' }}>{d.heure} · {s.lieu} · {s.animatrice ? `Animée par ${s.animatrice}` : 'Formatrice à confirmer'} · <span className="pastille">Niveau {s.niveau}</span></p>
      </div>
      <Link className="btn secondaire" to="/inscription">Rejoindre →</Link>
    </article>
  )
}
