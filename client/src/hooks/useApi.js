const API = import.meta.env.VITE_API_URL || '/api'

export function getToken() { return localStorage.getItem('sheshines_token') }
export function setToken(t) { t ? localStorage.setItem('sheshines_token', t) : localStorage.removeItem('sheshines_token') }
export function getUser() { try { return JSON.parse(localStorage.getItem('sheshines_user') || 'null') } catch { return null } }
export function setUser(u) { u ? localStorage.setItem('sheshines_user', JSON.stringify(u)) : localStorage.removeItem('sheshines_user') }

export async function api(path, { method = 'GET', body, auth = false } = {}) {
  const headers = { 'Content-Type': 'application/json' }
  if (auth && getToken()) headers.Authorization = `Bearer ${getToken()}`
  const res = await fetch(`${API}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || `Erreur ${res.status}`)
  return data
}

// Calendrier réel du tronc commun 2026-2027 (semaines 1 à 7, adopté).
// Sessions du lundi et du mercredi = modules ; mardi = English Club.
// Horaires : 17h00–18h30. Dates = lundis/mardis/mercredis des semaines indiquées.
export const EXEMPLE_SESSIONS = [
  { _id: 's1', titre: 'Webinar — Les métiers de la Tech', theme: 'Ouverture', date: '2026-12-07T17:00:00.000Z', lieu: 'En ligne', animatrice: 'Moussoukoura Diawara (L3 Développement)', niveau: 'Tous', statut: 'prevue', description: 'Ouverture du tronc commun : découvrir les métiers de la tech et le parcours du club.' },
  { _id: 's2', titre: 'English Club — How to Introduce Yourself', theme: 'Anglais', date: '2026-12-08T17:00:00.000Z', lieu: 'En ligne', animatrice: '', niveau: 'Tous', statut: 'prevue', description: 'Se présenter en anglais : alphabet, pronoms personnels, présent simple, vocabulaire du corps.' },
  { _id: 's3', titre: 'Astuces & Culture Tech', theme: 'Culture tech', date: '2026-12-09T17:00:00.000Z', lieu: 'En ligne', animatrice: 'Mariama Telly Bah (L3)', niveau: 'Tous', statut: 'prevue', description: 'Astuces pratiques et culture tech pour bien démarrer.' },
  { _id: 's4', titre: 'Windows', theme: 'Tronc commun', date: '2026-12-14T17:00:00.000Z', lieu: 'En ligne', animatrice: 'Saoudatou Barry', niveau: 'Tous', statut: 'prevue', description: 'Prendre en main Windows : système, fichiers, réglages essentiels.' },
  { _id: 's5', titre: 'Word', theme: 'Tronc commun', date: '2026-12-16T17:00:00.000Z', lieu: 'En ligne', animatrice: 'Mariama Koma', niveau: 'Tous', statut: 'prevue', description: 'Rédiger et mettre en forme des documents avec Word.' },
  { _id: 's6', titre: 'Excel', theme: 'Tronc commun', date: '2026-12-21T17:00:00.000Z', lieu: 'En ligne', animatrice: 'Hadiatou Diallo', niveau: 'Tous', statut: 'prevue', description: 'Tableaux, formules et mise en forme avec Excel.' },
  { _id: 's7', titre: 'Access', theme: 'Tronc commun', date: '2026-12-23T17:00:00.000Z', lieu: 'En ligne', animatrice: 'Fatoumata Binta Sow', niveau: 'Tous', statut: 'prevue', description: 'Premiers pas avec les bases de données : Access.' },
  { _id: 's8', titre: 'Algorithmique & Logique', theme: 'Tronc commun', date: '2026-12-28T17:00:00.000Z', lieu: 'En ligne', animatrice: 'Charlotte Haba (L2)', niveau: 'Tous', statut: 'prevue', description: 'Penser comme une informaticienne : logique, algorithmes, premiers raisonnements.' },
  { _id: 's9', titre: 'CSI — Culture et société de l’information', theme: 'Tronc commun', date: '2027-01-04T17:00:00.000Z', lieu: 'En ligne', animatrice: 'Oumou Sylla (L2)', niveau: 'Tous', statut: 'prevue', description: 'Comprendre le numérique dans la société : usages, enjeux, responsabilités.' },
  { _id: 's10', titre: 'Introduction aux réseaux', theme: 'Tronc commun', date: '2027-01-11T17:00:00.000Z', lieu: 'En ligne', animatrice: 'Seny Seny Solange Lamah (L3 Réseaux)', niveau: 'Tous', statut: 'prevue', description: 'Comment les machines communiquent : premières notions de réseaux.' },
  { _id: 's11', titre: 'Architecture & Systèmes d’exploitation', theme: 'Tronc commun', date: '2027-01-18T17:00:00.000Z', lieu: 'En ligne', animatrice: 'Housseinatou Diallo (L2)', niveau: 'Tous', statut: 'prevue', description: 'Ce qu’il y a dans un ordinateur et comment un système d’exploitation fonctionne.' },
  { _id: 's12', titre: 'Cybersécurité — Hygiène numérique', theme: 'Tronc commun', date: '2027-01-20T17:00:00.000Z', lieu: 'En ligne', animatrice: 'Moussoukoura Diawara', niveau: 'Tous', statut: 'prevue', description: 'Se protéger en ligne : mots de passe, arnaques, bonnes habitudes numériques.' },
]
export const EXEMPLE_SUPPORTS = [
  { _id: 'p1', titre: 'How to Introduce Yourself — fiche et vocabulaire', type: 'pdf', niveau: 'A1', auteur: 'English Club', description: 'Alphabet, pronoms personnels, présent simple, vocabulaire du corps. Support de la session 1 de l’English Club (mardi 8 décembre 2026).' },
  { _id: 'p2', titre: 'Algorithmique & Logique — premiers pas', type: 'pdf', niveau: 'Tous', auteur: 'Charlotte Haba', description: 'Logique, premiers algorithmes et exercices guidés du tronc commun.' },
  { _id: 'p3', titre: 'Excel — tableaux et formules', type: 'exercice', niveau: 'Tous', auteur: 'Hadiatou Diallo', description: 'Exercices pratiques du module Excel (semaine 3 du tronc commun).' },
]

// Actualités — exemples de démonstration uniquement (aucune absence réelle
// pour une vraie personne). Visibles par toutes les membres.
export const EXEMPLE_ACTUALITES = [
  { _id: 'a1', type: 'info_club', titre: 'Bienvenue dans Actualités', auteur: 'SheShineS — Club', role: 'admin', message: 'Exemple de démonstration : cet onglet rassemble les annonces des formatrices, les absences signalées, les infos du club, les infos tech et les courtes vidéos. Aucune annonce réelle pour l’instant.', raison: '', dateConcernee: '', createdAt: '2026-12-10T12:00:00.000Z' },
  { _id: 'a2', type: 'info_tech', titre: 'Astuce tech de la semaine (exemple)', auteur: 'SheShineS — Veille tech', role: 'admin', message: 'Exemple de démonstration : une courte info informatique sera publiée ici chaque semaine. Aucune info réelle pour l’instant.', raison: '', dateConcernee: '', createdAt: '2026-12-10T12:00:00.000Z' },
  { _id: 'a3', type: 'video', titre: 'Courte vidéo du club — à venir', auteur: 'SheShineS — Club', role: 'admin', message: 'Exemple de démonstration : une courte vidéo sera ajoutée ici. Aucune vidéo pour l’instant.', raison: '', dateConcernee: '', createdAt: '2026-12-10T12:00:00.000Z' },
]
