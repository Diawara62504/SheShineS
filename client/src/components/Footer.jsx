import { Link } from 'react-router-dom'
export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div><strong>SheShineS</strong><br />Apprendre l'anglais, ensemble, en confiance.</div>
        <nav><Link to="/a-propos">À propos</Link> · <Link to="/programme">Programme</Link> · <Link to="/sessions">Sessions</Link> · <Link to="/inscription">Rejoindre</Link></nav>
        <div>Club réservé aux filles.<br />Discrétion, respect, entraide.</div>
      </div>
    </footer>
  )
}
