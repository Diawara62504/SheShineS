import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { api, setToken, setUser } from '../hooks/useApi.js'

export default function Connexion() {
  const [pseudonyme, setPseudonyme] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [erreur, setErreur] = useState('')
  const navigate = useNavigate()
  const envoyer = async (e) => {
    e.preventDefault()
    setErreur('')
    try {
      const d = await api('/auth/connexion', { method: 'POST', body: { pseudonyme, motDePasse } })
      setToken(d.token); setUser(d.user)
      navigate(d.user?.role === 'admin' ? '/admin' : '/espace')
    } catch (err) { setErreur(err.message || 'Connexion impossible. Vérifie ton pseudo et ton mot de passe — et que ton inscription a bien été validée.') }
  }
  return (
    <div className="wrap">
      <section className="section">
        <Reveal><div className="form-hero"><h1>Connexion membre</h1>
        <p className="lead">Espace privé des membres du club. Tu te connectes avec ton pseudo et ton mot de passe — pas besoin d’e-mail. Si ton inscription n’a pas encore été validée par une administratrice, la connexion reste bloquée — c’est normal.</p>
        <p className="form-hero-fleurs" aria-hidden="true">✿ ✦ ❀ ✦ ✿</p></div></Reveal>
        <Reveal><form className="form form-pep" onSubmit={envoyer}>
          {erreur && <p className="alerte erreur">{erreur}</p>}
          <div className="champ"><label><span className="champ-icone">✦</span> Pseudo *</label><input required type="text" value={pseudonyme} onChange={(e) => setPseudonyme(e.target.value)} placeholder="Ex. AichaTech" /></div>
          <div className="champ"><label><span className="champ-icone">✦</span> Mot de passe *</label><input required type="password" value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} /></div>
          <button className="btn" type="submit">Se connecter →</button>
          <p style={{ marginTop: 14 }}>Pas encore membre ? <Link to="/inscription">S’inscrire gratuitement</Link></p>
        </form></Reveal>
      </section>
    </div>
  )
}
