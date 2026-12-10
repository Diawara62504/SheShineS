/* Seed SheShineS — calendrier réel du tronc commun 2026-2027 (semaines 1 à 7, adopté).
   Horaires : lundi / mardi / mercredi, 17h00–18h30.
   Note : chaque module demande 2 à 4 sessions (~14-15 semaines au total) — la
   spécialisation en février 2027 (confirmé le 10 décembre 2026).
   Aucune date de spécialisation n'est inventée ici : seules les sessions du
   tronc commun sont seedées. */
require('dotenv').config()
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const User = require('./models/User')
const Session = require('./models/Session')
const Support = require('./models/Support')
const Actualite = require('./models/Actualite')

const SESSIONS = [
  { titre: 'Webinar — Les métiers de la Tech', theme: 'Ouverture', date: new Date('2026-12-07T17:00:00Z'), lieu: 'En ligne', animatrice: 'Moussoukoura Diawara (L3 Développement)', niveau: 'Tous', pole: 'Tronc commun', description: 'Ouverture du tronc commun : découvrir les métiers de la tech et le parcours du club.' },
  { titre: 'English Club — How to Introduce Yourself', theme: 'Anglais', date: new Date('2026-12-08T17:00:00Z'), lieu: 'En ligne', animatrice: '', niveau: 'Tous', pole: 'English Club', description: 'Se présenter en anglais : alphabet, pronoms personnels, présent simple, vocabulaire du corps.' },
  { titre: 'Astuces & Culture Tech', theme: 'Culture tech', date: new Date('2026-12-09T17:00:00Z'), lieu: 'En ligne', animatrice: 'Mariama Telly Bah (L3)', niveau: 'Tous', pole: 'Tronc commun', description: 'Astuces pratiques et culture tech pour bien démarrer.' },
  { titre: 'Windows', theme: 'Tronc commun', date: new Date('2026-12-14T17:00:00Z'), lieu: 'En ligne', animatrice: 'Saoudatou Barry', niveau: 'Tous', pole: 'Tronc commun', description: 'Prendre en main Windows : système, fichiers, réglages essentiels.' },
  { titre: 'Word', theme: 'Tronc commun', date: new Date('2026-12-16T17:00:00Z'), lieu: 'En ligne', animatrice: 'Mariama Koma', niveau: 'Tous', pole: 'Tronc commun', description: 'Rédiger et mettre en forme des documents avec Word.' },
  { titre: 'Excel', theme: 'Tronc commun', date: new Date('2026-12-21T17:00:00Z'), lieu: 'En ligne', animatrice: 'Hadiatou Diallo', niveau: 'Tous', pole: 'Tronc commun', description: 'Tableaux, formules et mise en forme avec Excel.' },
  { titre: 'Access', theme: 'Tronc commun', date: new Date('2026-12-23T17:00:00Z'), lieu: 'En ligne', animatrice: 'Fatoumata Binta Sow', niveau: 'Tous', pole: 'Tronc commun', description: 'Premiers pas avec les bases de données : Access.' },
  { titre: 'Algorithmique & Logique', theme: 'Tronc commun', date: new Date('2026-12-28T17:00:00Z'), lieu: 'En ligne', animatrice: 'Charlotte Haba (L2)', niveau: 'Tous', pole: 'Tronc commun', description: 'Penser comme une informaticienne : logique, algorithmes, premiers raisonnements.' },
  { titre: 'CSI — Culture et société de l’information', theme: 'Tronc commun', date: new Date('2027-01-04T17:00:00Z'), lieu: 'En ligne', animatrice: 'Oumou Sylla (L2)', niveau: 'Tous', pole: 'Tronc commun', description: 'Comprendre le numérique dans la société : usages, enjeux, responsabilités.' },
  { titre: 'Introduction aux réseaux', theme: 'Tronc commun', date: new Date('2027-01-11T17:00:00Z'), lieu: 'En ligne', animatrice: 'Seny Seny Solange Lamah (L3 Réseaux)', niveau: 'Tous', pole: 'Tronc commun', description: 'Comment les machines communiquent : premières notions de réseaux.' },
  { titre: 'Architecture & Systèmes d’exploitation', theme: 'Tronc commun', date: new Date('2027-01-18T17:00:00Z'), lieu: 'En ligne', animatrice: 'Housseinatou Diallo (L2)', niveau: 'Tous', pole: 'Tronc commun', description: 'Ce qu’il y a dans un ordinateur et comment un système d’exploitation fonctionne.' },
  { titre: 'Cybersécurité — Hygiène numérique', theme: 'Tronc commun', date: new Date('2027-01-20T17:00:00Z'), lieu: 'En ligne', animatrice: 'Moussoukoura Diawara', niveau: 'Tous', pole: 'Tronc commun', description: 'Se protéger en ligne : mots de passe, arnaques, bonnes habitudes numériques.' },
]

const SUPPORTS = [
  { titre: 'How to Introduce Yourself — fiche et vocabulaire', description: 'Alphabet, pronoms personnels, présent simple, vocabulaire du corps. Support de la session 1 de l’English Club (mardi 8 décembre 2026).', type: 'pdf', niveau: 'A1', auteur: 'English Club' },
  { titre: 'Algorithmique & Logique — premiers pas', description: 'Logique, premiers algorithmes et exercices guidés du tronc commun.', type: 'pdf', niveau: 'Tous', auteur: 'Charlotte Haba' },
  { titre: 'Excel — tableaux et formules', description: 'Exercices pratiques du module Excel (semaine 3 du tronc commun).', type: 'exercice', niveau: 'Tous', auteur: 'Hadiatou Diallo' },
]

const ACTUALITES = [
  // Exemples de démonstration uniquement — aucune absence réelle pour une vraie personne.
  { type: 'info_club', titre: 'Bienvenue dans Actualités', auteur: 'SheShineS — Club', role: 'admin', message: 'Exemple de démonstration : cet onglet rassemble les annonces des formatrices, les absences signalées, les infos du club, les infos tech et les courtes vidéos. Aucune annonce réelle pour l’instant.' },
  { type: 'info_tech', titre: 'Astuce tech de la semaine (exemple)', auteur: 'SheShineS — Veille tech', role: 'admin', message: 'Exemple de démonstration : une courte info informatique sera publiée ici chaque semaine. Aucune info réelle pour l’instant.' },
  { type: 'video', titre: 'Courte vidéo du club — à venir', auteur: 'SheShineS — Club', role: 'admin', message: 'Exemple de démonstration : une courte vidéo sera ajoutée ici. Aucune vidéo pour l’instant.' },
]

async function main() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/sheshines'
  await mongoose.connect(uri)
  await Promise.all([User.deleteMany({}), Session.deleteMany({}), Support.deleteMany({}), Actualite.deleteMany({})])
  const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin123!', 10)
  await User.create({ pseudonyme: 'Admin', nomComplet: 'Administratrice SheShineS', email: process.env.ADMIN_EMAIL || 'admin@sheshines.org', motDePasse: hash, role: 'admin', statut: 'actif', pole: 'Développement' })
  const sessions = await Session.insertMany(SESSIONS)
  const supports = await Support.insertMany(SUPPORTS.map((s, i) => ({ ...s, session: sessions[i % sessions.length]._id })))
  const actus = await Actualite.insertMany(ACTUALITES)
  console.log(`Seed OK : 1 admin, ${sessions.length} sessions, ${supports.length} supports, ${actus.length} actualités (exemples de démonstration).`)
  await mongoose.disconnect()
}

main().catch((err) => { console.error('Seed KO :', err.message); process.exit(1) })
