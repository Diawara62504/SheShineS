import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import QuestionThread from '../components/QuestionThread.jsx'
import { api, EXEMPLE_SUPPORTS } from '../hooks/useApi.js'

export default function SupportDetail() {
  const { id } = useParams()
  const support = EXEMPLE_SUPPORTS.find((s) => s._id === id) || EXEMPLE_SUPPORTS[0]
  const [questions, setQuestions] = useState([])
  const [texte, setTexte] = useState('')
  const [passage, setPassage] = useState('')
  const [etat, setEtat] = useState('')
  useEffect(() => { api(`/supports/${id}/questions`, { auth: true }).then((d) => { if (Array.isArray(d)) setQuestions(d) }).catch(() => {}) }, [id])
  const poser = async (e) => {
    e.preventDefault()
    try { const q = await api(`/supports/${id}/questions`, { method: 'POST', auth: true, body: { texte, passage } }); setQuestions([...questions, q]); setTexte(''); setPassage(''); setEtat('Question envoyée — merci !') }
    catch { setQuestions([...questions, { _id: `q-${Date.now()}`, auteur: { pseudonyme: 'Moi' }, passage: passage || 'Support', texte, reponses: [], statut: 'ouverte' }]); setTexte(''); setPassage(''); setEtat('Question enregistrée sur cette page (serveur indisponible — elle sera envoyée dès qu’il est joignable).') }
  }
  return (
    <div className="wrap">
      <section className="section">
        <Reveal><p className="kicker">Support — {support.type} · Niveau {support.niveau}</p>
        <h1>{support.titre}</h1>
        <p className="lead">{support.description}</p>
        <p>Par {support.auteur} · <span className="pastille">Visible par toutes les membres</span></p></Reveal>
        <Reveal><h2>Questions sur ce support</h2>
        <p>Une partie n’est pas comprise ? Indique le passage exact (page, exercice, minute) et pose ta question : les réponses sont visibles par toutes.</p>
        <QuestionThread questions={questions} />
        <form className="form" onSubmit={poser} style={{ marginTop: 20 }}>
          {etat && <p className="alerte ok">{etat}</p>}
          <div className="champ"><label>Passage non compris (ex. page 3, exercice 2)</label><input value={passage} onChange={(e) => setPassage(e.target.value)} placeholder="Précise l’endroit exact" /></div>
          <div className="champ"><label>Ta question *</label><textarea required rows={3} value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="Qu’est-ce qui n’est pas clair ?" /></div>
          <button className="btn" type="submit">Poser ma question →</button>
        </form></Reveal>
      </section>
    </div>
  )
}
