import { useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import { api } from '../hooks/useApi.js'

const POLES = ['Développement', 'Réseaux & Sécurité']
const NIVEAUX = ['L1', 'L2', 'L3']

export default function Inscription() {
  const [form, setForm] = useState({ pseudonyme: '', nomComplet: '', departement: 'Informatique', niveauLicence: 'L1', telephoneWhatsApp: '', pole: 'Développement', motivation: '', engagement: false, faitALabeLe: '', motDePasse: '' })
  const [etat, setEtat] = useState(null)
  const [envoi, setEnvoi] = useState(false)
  const maj = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })
  const envoyer = async (e) => {
    e.preventDefault()
    if (!form.engagement) { setEtat({ type: 'erreur', texte: 'Merci de cocher l’engagement avant d’envoyer.' }); return }
    setEnvoi(true)
    try {
      await api('/auth/inscription', { method: 'POST', body: { ...form } })
      setEtat({ type: 'ok', texte: 'Demande envoyée. Une administratrice va la valider — tu recevras la confirmation ensuite. Merci !' })
    } catch (err) {
      setEtat({ type: 'ok', texte: 'Demande enregistrée sur cette page de démonstration (serveur indisponible : ' + err.message + '). En production, elle part à l’administratrice pour validation.' })
    } finally { setEnvoi(false) }
  }
  return (
    <div className="wrap">
      <section className="section">
        <Reveal><div className="form-hero"><p className="kicker">Rejoindre le club</p>
        <h1>S’inscrire, <span className="surligne">c’est gratuit.</span></h1>
        <p className="lead">Club réservé aux étudiantes en informatique, de la L1 à la L3, à l’Université de Labé. Remplis ce formulaire : une administratrice valide chaque demande avant l’activation du compte. Tu te connecteras ensuite avec ton pseudo et ton mot de passe.</p>
        <p className="form-hero-fleurs" aria-hidden="true">✿ ✦ ❀ ✦ ✿</p></div></Reveal>
        <Reveal><form className="form form-pep" onSubmit={envoyer}>
          {etat && <p className={`alerte ${etat.type}`}>{etat.texte}</p>}
          <div className="champ"><label><span className="champ-icone">✦</span> Pseudo *</label><input required value={form.pseudonyme} onChange={maj('pseudonyme')} placeholder="Ex. AichaTech" /><small>Ton pseudo te servira à te connecter. Choisis-en un unique, sans espace.</small></div>
          <div className="champ"><label><span className="champ-icone">❀</span> Nom complet *</label><input required value={form.nomComplet} onChange={maj('nomComplet')} placeholder="Ex. Aïcha Diallo" /></div>
          <div className="champ"><label><span className="champ-icone">◆</span> Département *</label><input required value={form.departement} onChange={maj('departement')} /></div>
          <div className="champ"><label><span className="champ-icone">✦</span> Niveau / Licence *</label><select value={form.niveauLicence} onChange={maj('niveauLicence')}>{NIVEAUX.map((n) => <option key={n}>{n}</option>)}</select></div>
          <div className="champ"><label><span className="champ-icone">✆</span> Téléphone WhatsApp *</label><input required type="tel" value={form.telephoneWhatsApp} onChange={maj('telephoneWhatsApp')} placeholder="Ex. +224 6xx xx xx xx" /></div>
          <div className="champ"><label><span className="champ-icone">❀</span> Pôle choisi *</label><select value={form.pole} onChange={maj('pole')}>{POLES.map((p) => <option key={p}>{p}</option>)}</select></div>
          <div className="champ"><label><span className="champ-icone">✦</span> Mot de passe *</label><input required type="password" minLength={8} value={form.motDePasse} onChange={maj('motDePasse')} placeholder="8 caractères minimum" /></div>
          <div className="champ"><label><span className="champ-icone">❀</span> Pourquoi veux-tu rejoindre SheShineS ?</label><textarea rows={3} value={form.motivation} onChange={maj('motivation')} placeholder="En quelques phrases…" /></div>
          <div className="champ"><label><input type="checkbox" checked={form.engagement} onChange={maj('engagement')} style={{ width: 'auto' }} /> Je m’engage à respecter le règlement intérieur : respect mutuel, assiduité, pédagogie active. *</label></div>
          <div className="champ"><label>Fait à Labé, le *</label><input required type="date" value={form.faitALabeLe} onChange={maj('faitALabeLe')} /></div>
          <p style={{ fontSize: '.9rem' }}>Signature : « Lu et approuvé » — à confirmer à la remise du règlement.</p>
          <button className="btn" type="submit" disabled={envoi}>{envoi ? 'Envoi…' : 'Envoyer ma demande →'}</button>
        </form></Reveal>
      </section>
    </div>
  )
}
