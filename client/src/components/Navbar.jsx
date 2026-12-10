import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import logo from '../assets/logo.png'
import { api, getToken, getUser, setToken, setUser } from '../hooks/useApi.js'

// Clé locale : date de la dernière visite des actualités par la membre.
// La cloche compte les actualités publiées depuis cette date.
const CLE_VUES = 'sheshines_actualites_vues'
export function marquerActualitesVues() {
  try { localStorage.setItem(CLE_VUES, new Date().toISOString()) } catch { /* stockage indisponible */ }
}
function dernieresVues() {
  try { return localStorage.getItem(CLE_VUES) || '' } catch { return '' }
}

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const connecte = !!getToken()
  const user = getUser()
  const [menuOuvert, setMenuOuvert] = useState(false)
  const [nouvelles, setNouvelles] = useState(0)

  // Compteur de notifications : actualités publiées depuis la dernière visite.
  // Recalculé à chaque changement de page et à chaque connexion.
  useEffect(() => {
    if (!connecte) { setNouvelles(0); return }
    const vues = dernieresVues()
    if (!vues) { setNouvelles(0); return }
    api(`/actualites?depuis=${encodeURIComponent(vues)}`)
      .then((d) => { if (Array.isArray(d)) setNouvelles(d.length) })
      .catch(() => {})
  }, [connecte, location.pathname])

  const quitter = () => { setToken(null); setUser(null); setMenuOuvert(false); navigate('/') }
  const fermerMenu = () => setMenuOuvert(false)

  return (
    <header className="nav">
      <div className="nav-in">
        <Link className="marque" to="/" onClick={fermerMenu}><img src={logo} alt="Emblème SheShineS" /><span className="marque-nom">SheShine<span className="s-final">S</span></span></Link>
        {connecte && (
          <Link className="cloche" to="/actualites" onClick={fermerMenu} aria-label={`${nouvelles} nouvelle(s) actualité(s)`} title="Actualités — nouveautés">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.7 21a2 2 0 0 1-3.4 0" /></svg>
            {nouvelles > 0 && <span className="cloche-compte">{nouvelles > 9 ? '9+' : nouvelles}</span>}
          </Link>
        )}
        <button type="button" className="nav-burger" aria-expanded={menuOuvert} aria-label={menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setMenuOuvert((o) => !o)}>☰ Menu</button>
        <nav className={`nav-liens${menuOuvert ? ' ouvert' : ''}`} aria-label="Navigation principale">
          <NavLink to="/" end onClick={fermerMenu}>Accueil</NavLink>
          <NavLink to="/a-propos" onClick={fermerMenu}>À propos</NavLink>
          <NavLink to="/programme" onClick={fermerMenu}>Programme</NavLink>
          <NavLink to="/sessions" onClick={fermerMenu}>Sessions</NavLink>
          <NavLink to="/formatrices" onClick={fermerMenu}>Formatrices</NavLink>
          <NavLink to="/actualites" onClick={fermerMenu}>Actualités{nouvelles > 0 && <span className="pastille-nouveau">{nouvelles}</span>}</NavLink>
          {connecte && <NavLink to="/espace" onClick={fermerMenu}>Mon espace</NavLink>}
          {connecte && <NavLink to="/salon" onClick={fermerMenu}>Salon ✿</NavLink>}
          {connecte && <NavLink to="/supports" onClick={fermerMenu}>Supports</NavLink>}
          {user?.role === 'admin' && <NavLink to="/admin" onClick={fermerMenu}>Admin</NavLink>}
          {!connecte && <Link className="btn secondaire btn-nav" to="/inscription" onClick={fermerMenu}>Rejoindre le club</Link>}
          {connecte
            ? <><span className="nav-pseudo">✦ {user?.pseudonyme || 'Membre'}</span><button type="button" className="btn btn-nav" onClick={quitter}>Quitter</button></>
            : <Link className="btn btn-nav" to="/connexion" onClick={fermerMenu}>Connexion</Link>}
        </nav>
      </div>
    </header>
  )
}
