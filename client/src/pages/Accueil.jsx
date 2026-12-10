import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import Reveal from '../components/Reveal.jsx'
import SessionTicket from '../components/SessionTicket.jsx'
import { api, EXEMPLE_SESSIONS } from '../hooks/useApi.js'

// Titre animé lettre par lettre : les lettres montent en vague, une par une,
// avec un léger scintillement — chic et discret, jamais envahissant.
function Lettres({ texte, depart = 0 }) {
  return (
    <span className="titre-lettres" aria-label={texte}>
      {[...texte].map((c, i) => (
        <span key={i} aria-hidden="true" className={`lettre${c === ' ' ? ' espace' : ''}${i === texte.length - 1 ? ' brille' : ''}`} style={{ animationDelay: `${depart + i * 0.045}s` }}>{c === ' ' ? ' ' : c}</span>
      ))}
    </span>
  )
}

// Paillettes bien visibles dans le hero (12, grandes et lumineuses) —
// le voile complet du site est dans le composant Paillettes (App.jsx).
const PAILLETTES = [
  { left: '4%', top: '10%', delai: '0s', taille: '1.4rem' },
  { left: '20%', top: '4%', delai: '1.2s', taille: '1.1rem', vert: true },
  { left: '38%', top: '14%', delai: '2.1s', taille: '1.6rem' },
  { left: '52%', top: '6%', delai: '.6s', taille: '1.2rem', vert: true },
  { left: '68%', top: '12%', delai: '1.7s', taille: '1.5rem' },
  { left: '84%', top: '8%', delai: '2.8s', taille: '1.2rem', vert: true },
  { left: '94%', top: '30%', delai: '1s', taille: '1.4rem' },
  { left: '12%', top: '72%', delai: '2.4s', taille: '1.2rem', vert: true },
  { left: '30%', top: '86%', delai: '.9s', taille: '1.4rem' },
  { left: '58%', top: '80%', delai: '1.9s', taille: '1.1rem', vert: true },
  { left: '76%', top: '88%', delai: '2.6s', taille: '1.5rem' },
  { left: '90%', top: '66%', delai: '1.4s', taille: '1.2rem', vert: true },
]

export default function Accueil() {
  const [sessions, setSessions] = useState(EXEMPLE_SESSIONS.slice(0, 3))
  const [horsLigne, setHorsLigne] = useState(false)
  useEffect(() => {
    api('/sessions').then((d) => { if (Array.isArray(d) && d.length) setSessions(d.slice(0, 3)) }).catch(() => setHorsLigne(true))
  }, [])
  return (
    <div className="wrap">
      <section className="hero">
        <div className="paillettes" aria-hidden="true">
          {PAILLETTES.map((p, i) => (
            <span key={i} className={`paillette${p.vert ? ' v' : ''}`} style={{ left: p.left, top: p.top, animationDelay: p.delai, fontSize: p.taille }}>✦</span>
          ))}
        </div>
        <div>
          <p className="kicker">Club des étudiantes en informatique — Université de Labé</p>
          <h1><Lettres texte="She ShineS" depart={0.1} /><br /><span className="titre-suite">in her own way.</span></h1>
          <p className="lead">Briller de sa propre façon. Apprendre, s'entraider, transmettre — de la théorie à la pratique, sans qu'aucune fille ne soit laissée derrière, et sans jamais avoir peur de poser une question.</p>
          <p><Link className="btn" to="/inscription">Rejoindre le club — c'est gratuit →</Link> <Link className="btn secondaire" to="/programme">Voir le programme</Link></p>
          <p style={{ fontSize: '.9rem' }}>Adhésion gratuite · L1, L2, L3 · Lundi, mardi et mercredi, 17h00 – 18h30</p>
        </div>
        <div className="medaille"><img src={logo} alt="Emblème SheShineS" /></div>
      </section>

      <Reveal><div className="bande">
        <div><b>3</b><span>jours par semaine</span></div>
        <div><b>1h30</b><span>par session</span></div>
        <div><b>5</b><span>phases en 2026–2027</span></div>
        <div><b>0 FG</b><span>adhésion gratuite</span></div>
      </div></Reveal>

      <section className="section">
        <Reveal><h2>Nos valeurs</h2></Reveal>
        <div className="grille">
          {[['Solidarité', 'On avance ensemble. Aucune fille n’est laissée derrière.'], ['Transmission', 'Celles qui apprennent transmettent à leur tour.'], ['Discipline', 'Présente, préparée, régulière — on s’engage sérieusement.'], ['Excellence', 'On vise le solide : comprendre, pratiquer, réaliser.'], ['Confiance', 'Ici, on peut demander sans peur. Aucune question n’est bête.']].map(([t, d], i) => (
            <Reveal key={t} delay={i * 90}><article className="carte-valeur"><h3>{t}</h3><p>{d}</p></article></Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <Reveal><h2>Prochaines sessions</h2>
        <p>Tronc commun — semaines 1 à 7, de décembre 2026 à janvier 2027. Lundi : Développement. Mardi : English Club. Mercredi : Réseaux &amp; Sécurité.</p></Reveal>
        {horsLigne && <p className="alerte info">Programme affiché hors-ligne (données d’exemple) — le serveur n’est pas joignable pour le moment.</p>}
        <div style={{ display: 'grid', gap: 14 }}>
          {sessions.map((s, i) => <Reveal key={s._id} delay={i * 80}><SessionTicket s={s} /></Reveal>)}
        </div>
        <p style={{ marginTop: 18 }}><Link className="btn secondaire" to="/sessions">Toutes les sessions →</Link></p>
      </section>

      <section className="section">
        <Reveal><h2>Comment ça marche, en 5 étapes</h2>
        <p><strong>Découvrir → Comprendre → Pratiquer → Réaliser → Transmettre.</strong> Chaque session de 1h30 suit le même rythme : 10 min de rappel, 25 min de théorie, 30 min d’exercices, 20 min de mise en situation et correction, 5 min de résumé et de devoirs.</p>
        <p>En L1 on découvre, en L2 on consolide et on commence à transmettre, en L3 on approfondit, on encadre et on transmet. Après 3 ans : un portfolio, des compétences solides et une expérience de transmission — avec un carnet de progression individuel.</p></Reveal>
      </section>
    </div>
  )
}
