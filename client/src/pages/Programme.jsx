import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'

const PHASES = [
  ['Phase 1 — Nov.–Déc. 2026', 'Tronc commun', 'Bases pour toutes : bureautique, algorithmique, culture numérique, réseaux, cybersécurité.'],
  ['Phase 2 — Février 2027', 'Début de la spécialisation', 'Chaque membre choisit son pôle : Développement ou Réseaux & Sécurité.'],
  ['Phase 3 — Mars–Avr. 2027', 'Approfondissement', 'On approfondit les modules de son pôle, par la pratique.'],
  ['Phase 4 — Mai–Juin 2027', 'Projets', 'Projets concrets en équipe, encadrés par les L3 et les formatrices.'],
  ['Phase 5 — Juillet 2027', 'Évaluation & valorisation', 'Présentations, soutenance orale en anglais, certificat pour les membres assidues ayant validé leurs projets.'],
]
const TRONC = [
  ['Webinar — Les métiers de la Tech', 'Moussoukoura Diawara (L3 Développement)', 'Ouverture'],
  ['Windows', 'Saoudatou Barry', 'Système & fichiers'],
  ['Word', 'Mariama Koma', 'Rédaction de documents'],
  ['Excel', 'Hadiatou Diallo', 'Tableaux & formules'],
  ['Access', 'Fatoumata Binta Sow', 'Bases de données'],
  ['Algorithmique & Logique', 'Charlotte Haba (L2)', 'Penser comme une informaticienne'],
  ['CSI — Culture et société de l’information', 'Oumou Sylla (L2)', 'Numérique & société'],
  ['Architecture & Systèmes d’exploitation', 'Housseinatou Diallo (L2)', 'Matériel & OS'],
  ['Introduction aux réseaux', 'Seny Seny Solange Lamah (L3 Réseaux)', 'Premières notions'],
  ['Cybersécurité — Hygiène numérique', 'Moussoukoura Diawara', 'Se protéger en ligne'],
  ['Astuces & Culture Tech', 'Mariama Telly Bah (L3)', 'Astuces pratiques'],
]
const SEMAINES = [
  ['Semaine 1 — 7 au 9 déc. 2026', 'Webinar (lun.), English Club (mar.), Astuces & Culture Tech (mer.)'],
  ['Semaine 2 — 14 au 16 déc. 2026', 'Windows (lun.), English Club (mar.), Word (mer.)'],
  ['Semaine 3 — 21 au 23 déc. 2026', 'Excel (lun.), English Club (mar.), Access (mer.)'],
  ['Semaine 4 — 28 au 30 déc. 2026', 'Algorithmique & Logique'],
  ['Semaine 5 — 4 au 6 janv. 2027', 'CSI'],
  ['Semaine 6 — 11 au 13 janv. 2027', 'Introduction aux réseaux'],
  ['Semaine 7 — 18 au 20 janv. 2027', 'Architecture & Systèmes d’exploitation, Cybersécurité — Hygiène numérique'],
]

export default function Programme() {
  return (
    <div className="wrap">
      <section className="section">
        <Reveal><p className="kicker">Programme annuel 2026–2027</p>
        <h1>Une année, <span className="surligne">cinq phases.</span></h1>
        <p className="lead">Lundi : Développement. Mardi : English Club, tous niveaux. Mercredi : Réseaux &amp; Sécurité. Chaque session dure 1h30, de 17h00 à 18h30 : 10 min de rappel, 25 min de théorie, 30 min d’exercices, 20 min de mise en situation et correction, 5 min de résumé et de devoirs.</p>
        <p className="alerte info"><strong>Note sur le calendrier :</strong> chaque module du tronc commun demande 2 à 4 sessions, soit environ 14 à 15 semaines au total. Le tableau des 7 semaines ci-dessous est le calendrier adopté ; la spécialisation est confirmée en <strong>février 2027</strong>.</p></Reveal>
      </section>

      <section className="section">
        <Reveal><h2>Les 5 phases</h2>
        <div className="grille">{PHASES.map(([t, s, d], i) => (<Reveal key={t} delay={i * 80}><article className="carte-valeur"><span className="pastille">{s}</span><h3 style={{ marginTop: 10 }}>{t}</h3><p>{d}</p></article></Reveal>))}</div></Reveal>
      </section>

      <section className="section">
        <Reveal><h2>Tronc commun — 7 modules + webinar d’ouverture</h2>
        <table className="calendrier"><thead><tr><th>Module</th><th>Formatrice</th><th>Contenu</th></tr></thead>
        <tbody>{TRONC.map(([m, f, c]) => (<tr key={m}><td><strong>{m}</strong></td><td>{f}</td><td>{c}</td></tr>))}</tbody></table></Reveal>
      </section>

      <section className="section">
        <Reveal><h2>Calendrier du tronc commun — semaines 1 à 7</h2>
        <table className="calendrier"><thead><tr><th>Semaine</th><th>Contenu</th></tr></thead>
        <tbody>{SEMAINES.map(([s, c]) => (<tr key={s}><td><strong>{s}</strong></td><td>{c}</td></tr>))}</tbody></table>
        <p style={{ marginTop: 12 }}>Avant février 2027, les lundis et mercredis sont en tronc commun pour toutes. Le mardi reste l’English Club.</p></Reveal>
      </section>

      <section className="section">
        <Reveal><h2>Pôle Développement</h2>
        <p>Algorithmique avancée &amp; structures de données · Python · Web Frontend (HTML5 / CSS3) · JavaScript et interactivité · Programmation orientée objet · Bases de données &amp; SQL · Git / GitHub et travail collaboratif · Projet pratique.</p>
        <p><strong>Formatrices :</strong> Mariama Telly Bah (algorithmique avancée, POO) · Fatoumata Binta Diallo (Python, bases de données / SQL) · Mariama Koma (Frontend, Git / GitHub) · Moussoukoura Diawara (JavaScript).</p>
        <h2>Pôle Réseaux &amp; Cybersécurité — 8 modules</h2>
        <ol>
          <li>Modèle OSI / TCP-IP, adressage IP et subnetting</li>
          <li>Administration Linux &amp; durcissement</li>
          <li>Commutation / routage et services : VLAN, DNS, DHCP, NAT</li>
          <li>Analyse de trafic et détection d’intrusion — Wireshark</li>
          <li>Menaces, vulnérabilités et introduction au pentesting</li>
          <li>Sécurité réseau : pare-feu, VPN</li>
          <li>Cryptographie appliquée et sécurité des accès : SSH, SSL / TLS</li>
          <li>Projet pratique</li>
        </ol>
        <p><strong>Formatrices :</strong> Solange Lamah (OSI / subnetting, commutation / routage) · Hadiatou Diallo (Wireshark, pare-feu / VPN) · Moussoukoura Diawara (Linux, pentesting, cryptographie).</p>
        <p><Link className="btn secondaire" to="/formatrices">Voir toutes les formatrices →</Link></p>
        <h2>English Club</h2>
        <p>Tous les mardis, tous niveaux. Formatrice à confirmer. Session 1 — mardi 8 décembre 2026 : <em>How to Introduce Yourself</em> — alphabet, pronoms personnels, présent simple, vocabulaire du corps.</p></Reveal>
      </section>
    </div>
  )
}
