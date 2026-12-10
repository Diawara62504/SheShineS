import { useEffect, useState } from 'react'

// Paillettes & fleurs — voile scintillant sur tout le site, visible comme sur
// la maquette : étincelles dorées et vert lime qui tombent et dérivent
// lentement, pétales-fleurs (✿ ❀) vertes et dorées, jamais de rose.
// Rythme synchronisé : toutes les durées sont des multiples de 6 s, les
// délais sont échelonnés. CSS transform/opacity uniquement, ~30 particules.
// Un clic sur un bouton ou une carte déclenche une petite explosion d'étincelles.
// `prefers-reduced-motion` masque tout le voile (voir design-system.css).
const ETINCELLES = [
  { left: '3%', top: '-4%', taille: '1.1rem', delai: '0s', duree: '12s', cou: 'or', chute: true },
  { left: '9%', top: '22%', taille: '.8rem', delai: '1s', duree: '6s', cou: 'lime' },
  { left: '14%', top: '58%', taille: '1.2rem', delai: '2.5s', duree: '12s', cou: 'or', chute: true },
  { left: '19%', top: '8%', taille: '.7rem', delai: '4s', duree: '6s', cou: 'vert' },
  { left: '25%', top: '38%', taille: '1rem', delai: '.5s', duree: '6s', cou: 'or' },
  { left: '31%', top: '70%', taille: '.8rem', delai: '3s', duree: '12s', cou: 'lime', chute: true },
  { left: '37%', top: '15%', taille: '1.3rem', delai: '5s', duree: '6s', cou: 'or' },
  { left: '44%', top: '48%', taille: '.7rem', delai: '1.5s', duree: '6s', cou: 'lime' },
  { left: '49%', top: '5%', taille: '.9rem', delai: '2s', duree: '12s', cou: 'vert', chute: true },
  { left: '55%', top: '64%', taille: '1.1rem', delai: '4.5s', duree: '6s', cou: 'or' },
  { left: '61%', top: '28%', taille: '.8rem', delai: '.8s', duree: '6s', cou: 'lime' },
  { left: '67%', top: '82%', taille: '1rem', delai: '3.5s', duree: '12s', cou: 'or', chute: true },
  { left: '72%', top: '12%', taille: '.7rem', delai: '5.5s', duree: '6s', cou: 'vert' },
  { left: '78%', top: '44%', taille: '1.2rem', delai: '1.2s', duree: '6s', cou: 'or' },
  { left: '83%', top: '68%', taille: '.9rem', delai: '2.8s', duree: '12s', cou: 'lime', chute: true },
  { left: '88%', top: '30%', taille: '.8rem', delai: '4.2s', duree: '6s', cou: 'or' },
  { left: '93%', top: '55%', taille: '1.1rem', delai: '.3s', duree: '6s', cou: 'lime' },
  { left: '97%', top: '10%', taille: '.7rem', delai: '3.8s', duree: '12s', cou: 'vert', chute: true },
  { left: '6%', top: '86%', taille: '.9rem', delai: '5.2s', duree: '6s', cou: 'or' },
  { left: '34%', top: '92%', taille: '.8rem', delai: '2.2s', duree: '6s', cou: 'lime' },
  { left: '58%', top: '88%', taille: '1rem', delai: '4.8s', duree: '6s', cou: 'or' },
  { left: '90%', top: '90%', taille: '.8rem', delai: '1.8s', duree: '6s', cou: 'vert' },
]

const FLEURS = [
  { left: '7%', top: '30%', taille: '1.4rem', delai: '0s', signe: '✿', cou: 'lime' },
  { left: '16%', top: '66%', taille: '1.1rem', delai: '2s', signe: '❀', cou: 'or' },
  { left: '28%', top: '12%', taille: '1.3rem', delai: '4s', signe: '✿', cou: 'vert' },
  { left: '41%', top: '78%', taille: '1rem', delai: '1s', signe: '❀', cou: 'lime' },
  { left: '52%', top: '24%', taille: '1.5rem', delai: '3s', signe: '✿', cou: 'or' },
  { left: '64%', top: '58%', taille: '1.1rem', delai: '5s', signe: '❀', cou: 'vert' },
  { left: '76%', top: '18%', taille: '1.3rem', delai: '1.5s', signe: '✿', cou: 'lime' },
  { left: '86%', top: '74%', taille: '1rem', delai: '3.5s', signe: '❀', cou: 'or' },
  { left: '94%', top: '42%', taille: '1.2rem', delai: '2.5s', signe: '✿', cou: 'vert' },
  { left: '47%', top: '92%', taille: '1rem', delai: '4.5s', signe: '❀', cou: 'lime' },
]

const ECLATS = [
  { dx: 0, dy: -34 }, { dx: 24, dy: -24 }, { dx: 34, dy: 0 }, { dx: 24, dy: 24 },
  { dx: 0, dy: 34 }, { dx: -24, dy: 24 }, { dx: -34, dy: 0 }, { dx: -24, dy: -24 },
]

export default function Paillettes() {
  const [rafales, setRafales] = useState([])
  useEffect(() => {
    const surClic = (e) => {
      const cible = e.target.closest('.btn, .carte-valeur, .ticket, .onglet, .ligne-support')
      if (!cible) return
      const id = Date.now() + Math.random()
      setRafales((r) => [...r, { id, x: e.clientX, y: e.clientY }])
      window.setTimeout(() => setRafales((r) => r.filter((b) => b.id !== id)), 900)
    }
    document.addEventListener('click', surClic)
    return () => document.removeEventListener('click', surClic)
  }, [])
  return (
    <div className="paillettes-site" aria-hidden="true">
      {ETINCELLES.map((p, i) => (
        <span key={`e${i}`} className={`etincelle ${p.chute ? 'chute' : 'flotte'} c-${p.cou}`} style={{ left: p.left, top: p.top, fontSize: p.taille, animationDelay: p.delai, animationDuration: p.duree }}>✦</span>
      ))}
      {FLEURS.map((f, i) => (
        <span key={`f${i}`} className={`fleur-flotte c-${f.cou}`} style={{ left: f.left, top: f.top, fontSize: f.taille, animationDelay: f.delai }}>{f.signe}</span>
      ))}
      {rafales.map((b) => (
        <span key={b.id} className="rafale" style={{ left: b.x, top: b.y }}>
          {ECLATS.map((e, i) => (
            <span key={i} className={`eclat c-${i % 2 === 0 ? 'or' : 'lime'}`} style={{ '--dx': `${e.dx}px`, '--dy': `${e.dy}px` }}>✦</span>
          ))}
        </span>
      ))}
    </div>
  )
}
