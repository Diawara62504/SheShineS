import Reveal from '../components/Reveal.jsx'

export default function Apropos() {
  return (
    <div className="wrap">
      <section className="section">
        <Reveal><p className="kicker">À propos</p>
        <h1>She Shine<span className="s-final">S</span><br />in her own way.</h1>
        <p className="lead">SheShineS est un club pour les étudiantes en informatique de la Licence 1 à la Licence 3 à l’Université de Labé. Sa mission : apprendre, s’entraider, et développer ensemble des compétences techniques et en anglais — de la théorie à la pratique.</p>
        <p>Le club est né d’un constat simple : beaucoup de filles hésitent à poser des questions, de peur de se tromper ou d’être jugées. Ici, c’est l’inverse : poser une question est encouragé, se tromper fait partie de l’apprentissage, et aucune fille n’est laissée derrière.</p>
        <p>L’adhésion est <strong>gratuite</strong>. L’engagement, lui, est sérieux : être présente, préparer, participer, et transmettre à son tour ce qu’on a appris.</p></Reveal>
      </section>

      <section className="section">
        <Reveal><h2>Notre méthode, en 5 étapes</h2>
        <p><strong>1. Découvrir</strong> — on rencontre une notion nouvelle.<br /><strong>2. Comprendre</strong> — on l’explique avec des exemples concrets.<br /><strong>3. Pratiquer</strong> — on s’exerce, en groupe et seule.<br /><strong>4. Réaliser</strong> — on construit quelque chose de réel : un projet, une présentation.<br /><strong>5. Transmettre</strong> — on l’enseigne à une autre membre. C’est là qu’on sait vraiment qu’on a compris.</p>
        <h2>Le parcours sur 3 ans</h2>
        <p><strong>L1 — Découvrir :</strong> on découvre l’informatique, les outils, l’anglais du club.<br /><strong>L2 — Consolider et commencer à transmettre :</strong> on approfondit et on aide les L1.<br /><strong>L3 — Approfondir, encadrer, transmettre :</strong> on encadre des sessions et on mène des projets.</p>
        <p>À l’arrivée : un portfolio, des compétences solides et une expérience de transmission — suivies dans un <strong>carnet de progression</strong> individuel.</p></Reveal>
      </section>

      <section className="section">
        <Reveal><h2>Nos valeurs</h2>
        <p><strong>Solidarité, Transmission, Discipline, Excellence, Confiance.</strong></p>
        <h2>Règlement intérieur — l’essentiel</h2>
        <ul>
          <li><strong>Art. 1 — Respect mutuel :</strong> zéro rivalité, zéro conflit. Moqueries et dénigrement interdits ; diviser le groupe peut entraîner l’exclusion.</li>
          <li><strong>Art. 2 — Assiduité :</strong> présente à chaque session ; toute absence doit être justifiée avant la session. Plus de 3 absences non justifiées = exclusion définitive.</li>
          <li><strong>Art. 3 — Pédagogie active :</strong> chaque formatrice doit maîtriser son sujet avant la session.</li>
          <li><strong>Art. 4 — Sanctions :</strong> avertissement, puis exclusion définitive en cas de manquement grave ou répété.</li>
        </ul>
        <p>Le règlement complet 2026–2027 est remis à l’inscription et signé « Lu et approuvé ».</p></Reveal>
      </section>
    </div>
  )
}
