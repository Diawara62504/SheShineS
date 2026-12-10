import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { api, EXEMPLE_SUPPORTS } from '../hooks/useApi.js'

export default function Supports() {
  const [supports, setSupports] = useState(EXEMPLE_SUPPORTS)
  const [niveau, setNiveau] = useState('Tous')
  useEffect(() => { api('/supports', { auth: true }).then((d) => { if (Array.isArray(d) && d.length) setSupports(d) }).catch(() => {}) }, [])
  const filtres = supports.filter((s) => niveau === 'Tous' || s.niveau === niveau || s.niveau === 'Tous')
  return (
    <div className="wrap">
      <section className="section">
        <Reveal><p className="kicker">Espace membres — Supports</p>
        <h1>Tous les supports, <span className="surligne">pour toutes.</span></h1>
        <p className="lead">Chaque support déposé par une formatrice est visible par toutes les membres. Si une partie n’est pas comprise, pose ta question directement sur le support : les réponses profitent à tout le groupe.</p></Reveal>
        <p>
          <label>Filtrer par niveau : </label>
          <select value={niveau} onChange={(e) => setNiveau(e.target.value)} style={{ padding: '8px 12px', borderRadius: 12, border: '1.5px solid rgba(7,91,53,.2)' }}>
            {['Tous', 'A1', 'A2', 'B1', 'B2'].map((n) => <option key={n}>{n}</option>)}
          </select>
        </p>
        <div>
          {filtres.map((s, i) => (
            <Link className="ligne-support" key={s._id} to={`/supports/${s._id}`}>
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <span><h3 style={{ marginBottom: 2 }}>{s.titre}</h3><p style={{ margin: 0 }}>{s.description}<br /><span className="pastille">{s.type}</span> <span className="pastille">Niveau {s.niveau}</span> · par {s.auteur}</p></span>
            </Link>
          ))}
          {!filtres.length && <p className="alerte info">Aucun support pour ce niveau pour le moment.</p>}
        </div>
      </section>
    </div>
  )
}
