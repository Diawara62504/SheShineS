import Reveal from '../components/Reveal.jsx'

// Liste réelle des formatrices et des modules qu'elles dispensent.
// Aucune photo : initiales uniquement, par discrétion.
const FORMATRICES = [
  { nom: 'Moussoukoura Diawara', niveau: 'L3 — Développement', modules: ['Webinar — Les métiers de la Tech', 'Cybersécurité — Hygiène numérique', 'JavaScript'] },
  { nom: 'Charlotte Haba', niveau: 'L2', modules: ['Algorithmique & Logique'] },
  { nom: 'Oumou Sylla', niveau: 'L2', modules: ['CSI — Culture et société de l’information'] },
  { nom: 'Housseinatou Diallo', niveau: 'L2', modules: ['Architecture & Systèmes d’exploitation'] },
  { nom: 'Seny Seny Solange Lamah', niveau: 'L3 — Réseaux', modules: ['Introduction aux réseaux', 'Modèle OSI / TCP-IP & subnetting', 'Commutation / Routage & services réseau'] },
  { nom: 'Mariama Telly Bah', niveau: 'L3', modules: ['Astuces informatiques & Culture Tech', 'Algorithmique avancée', 'Programmation orientée objet'] },
  { nom: 'Saoudatou Barry', niveau: '', modules: ['Windows'] },
  { nom: 'Mariama Koma', niveau: '', modules: ['Word', 'Frontend HTML / CSS', 'Git / GitHub'] },
  { nom: 'Hadiatou Diallo', niveau: '', modules: ['Excel', 'Analyse de trafic — Wireshark', 'Pare-feux & VPN'] },
  { nom: 'Fatoumata Binta Sow', niveau: '', modules: ['Access'] },
  { nom: 'Fatoumata Binta Diallo', niveau: '', modules: ['Python', 'Bases de données & SQL'] },
  { nom: 'English Club', niveau: 'Formatrice à confirmer', modules: ['English Club — tous niveaux, tous les mardis'] },
]

function initiales(nom) {
  if (nom === 'English Club') return '✦'
  const mots = nom.split(' ').filter(Boolean)
  return ((mots[0] || '')[0] + (mots[mots.length - 1] || '')[0]).toUpperCase()
}

export default function Formatrices() {
  return (
    <div className="wrap">
      <section className="section">
        <Reveal><p className="kicker">Les formatrices</p>
        <h1>Celles qui <span className="surligne">transmettent.</span></h1>
        <p className="lead">Des étudiantes qui enseignent à d’autres étudiantes. Chaque formatrice dispense ses modules, prépare ses sessions et répond aux questions — en L1 on découvre, en L2 on consolide, en L3 on encadre.</p></Reveal>
        <div className="grille">
          {FORMATRICES.map((f, i) => (
            <Reveal key={f.nom} delay={Math.min(i, 6) * 80}>
              <article className="carte-valeur">
                <span className="avatar" style={{ width: 52, height: 52, fontSize: '1.15rem', marginBottom: 10 }}>{initiales(f.nom)}</span>
                <h3 style={{ marginBottom: 4 }}>{f.nom}</h3>
                {f.niveau && <p><span className="pastille">{f.niveau}</span></p>}
                <ul style={{ margin: '8px 0 0', paddingLeft: 18 }}>
                  {f.modules.map((m) => <li key={m}>{m}</li>)}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
        <p style={{ marginTop: 18 }}>Tu veux transmettre à ton tour ? En L2 on commence à accompagner, en L3 on encadre des sessions.</p>
      </section>
    </div>
  )
}
