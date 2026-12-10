export default function QuestionThread({ questions = [] }) {
  if (!questions.length) return <p className="alerte info">Aucune question pour le moment. Sois la première à poser une question sur ce support.</p>
  return (
    <div className="fil">
      {questions.map((q) => (
        <article className="question" key={q._id}>
          <p><span className="avatar">{(q.auteur?.pseudonyme || 'M')[0].toUpperCase()}</span><strong>{q.auteur?.pseudonyme || 'Membre'}</strong> <span className="pastille">{q.passage || 'Support'}</span> {q.statut === 'resolue' && <span className="pastille">✓ Comprise</span>}</p>
          <p>{q.texte}</p>
          {(q.reponses || []).map((r, i) => (
            <div className="reponse" key={i}>
              <p style={{ marginBottom: 4 }}><span className="avatar">{(r.auteur?.pseudonyme || 'A')[0].toUpperCase()}</span><strong>{r.auteur?.pseudonyme || 'Animatrice'}</strong> {r.estAnimatrice && <span className="admin-badge">Animatrice</span>}</p>
              <p style={{ margin: 0 }}>{r.texte}</p>
            </div>
          ))}
        </article>
      ))}
    </div>
  )
}
