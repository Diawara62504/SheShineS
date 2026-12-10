const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')
const Inscription = require('../models/Inscription')
const { auth } = require('../middleware/auth')

const router = express.Router()
const signer = (u) => jwt.sign({ id: u._id, role: u.role, pseudonyme: u.pseudonyme }, process.env.JWT_SECRET || 'dev-secret-change-moi', { expiresIn: process.env.JWT_EXPIRES_IN || '7d' })

// Connexion par pseudo + mot de passe (l'e-mail n'est plus utilisé pour se connecter).
// Le pseudonyme est cherché sans tenir compte de la casse.
const echapperRegex = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Inscription au club (formulaire public, adhésion gratuite, validation admin).
router.post('/inscription', async (req, res) => {
  try {
    const { nomComplet, departement, niveauLicence, telephoneWhatsApp, email, pole, motivation, engagement, faitALabeLe, motDePasse, pseudonyme } = req.body
    const pseudo = typeof pseudonyme === 'string' ? pseudonyme.trim() : ''
    if (!pseudo || !nomComplet || !telephoneWhatsApp || !pole || !motDePasse) return res.status(400).json({ message: 'Pseudo, nom complet, téléphone WhatsApp, pôle et mot de passe sont obligatoires.' })
    const pseudoPris = await User.findOne({ pseudonyme: { $regex: `^${echapperRegex(pseudo)}$`, $options: 'i' } })
    if (pseudoPris) return res.status(409).json({ message: 'Ce pseudo est déjà pris. Choisis-en un autre.' })
    if (email) { const deja = await User.findOne({ email }); if (deja) return res.status(409).json({ message: 'Un compte existe déjà avec cet e-mail.' }) }
    const hash = await bcrypt.hash(motDePasse, 10)
    const user = await User.create({
      pseudonyme: pseudo, nomComplet, email: email || undefined,
      motDePasse: hash, departement, niveauLicence, telephoneWhatsApp, pole, motivation, engagement: !!engagement,
      faitALabeLe: faitALabeLe ? new Date(faitALabeLe) : undefined, statut: 'en_attente',
    })
    const inscription = await Inscription.create({ nomComplet, departement, niveauLicence, telephoneWhatsApp, email, pole, motivation, engagement: !!engagement, faitALabeLe: faitALabeLe ? new Date(faitALabeLe) : undefined, user: user._id })
    return res.status(201).json({ message: 'Demande envoyée — validation par une administratrice.', inscriptionId: inscription._id })
  } catch (err) { return res.status(500).json({ message: 'Erreur lors de l’inscription.', detail: err.message }) }
})

router.post('/connexion', async (req, res) => {
  try {
    const { pseudonyme, motDePasse } = req.body
    const pseudo = typeof pseudonyme === 'string' ? pseudonyme.trim() : ''
    if (!pseudo || !motDePasse) return res.status(401).json({ message: 'Identifiants incorrects.' })
    const user = await User.findOne({ pseudonyme: { $regex: `^${echapperRegex(pseudo)}$`, $options: 'i' } }).select('+motDePasse')
    if (!user) return res.status(401).json({ message: 'Identifiants incorrects.' })
    if (!(await bcrypt.compare(motDePasse, user.motDePasse))) return res.status(401).json({ message: 'Identifiants incorrects.' })
    if (user.statut !== 'actif') return res.status(403).json({ message: 'Compte en attente de validation par une administratrice.' })
    const u = user.toObject(); delete u.motDePasse
    return res.json({ token: signer(user), user: u })
  } catch (err) { return res.status(500).json({ message: 'Erreur de connexion.', detail: err.message }) }
})

// Changer son mot de passe depuis le tableau de bord (membre connectée).
// Toutes les membres pré-inscrites démarrent avec le mot de passe temporaire
// 12345678 : elles le changent ici, dans leur espace.
router.post('/mot-de-passe', auth, async (req, res) => {
  try {
    const { motDePasseActuel, nouveauMotDePasse } = req.body
    if (!motDePasseActuel || !nouveauMotDePasse) return res.status(400).json({ message: 'Mot de passe actuel et nouveau mot de passe sont obligatoires.' })
    if (nouveauMotDePasse.length < 8) return res.status(400).json({ message: 'Le nouveau mot de passe doit contenir au moins 8 caractères.' })
    const user = await User.findById(req.user.id).select('+motDePasse')
    if (!user) return res.status(404).json({ message: 'Membre introuvable.' })
    if (!(await bcrypt.compare(motDePasseActuel, user.motDePasse))) return res.status(401).json({ message: 'Ton mot de passe actuel est incorrect.' })
    user.motDePasse = await bcrypt.hash(nouveauMotDePasse, 10)
    await user.save()
    return res.json({ message: 'Mot de passe changé. Pense à le noter quelque part de sûr.' })
  } catch (err) { return res.status(500).json({ message: 'Erreur lors du changement de mot de passe.', detail: err.message }) }
})

router.get('/moi', auth, async (req, res) => {
  const user = await User.findById(req.user.id).select('-motDePasse')
  if (!user) return res.status(404).json({ message: 'Membre introuvable.' })
  return res.json(user)
})

// Modifier ses informations depuis le tableau de bord (téléphone, niveau, pôle,
// département, motivation). Le pseudo et le nom complet ne changent pas ici.
router.put('/moi', auth, async (req, res) => {
  try {
    const { telephoneWhatsApp, niveauLicence, pole, departement, motivation } = req.body
    const maj = {}
    if (typeof telephoneWhatsApp === 'string') maj.telephoneWhatsApp = telephoneWhatsApp.trim()
    if (['L1', 'L2', 'L3'].includes(niveauLicence)) maj.niveauLicence = niveauLicence
    if (['Développement', 'Réseaux & Sécurité'].includes(pole)) maj.pole = pole
    if (typeof departement === 'string' && departement.trim()) maj.departement = departement.trim()
    if (typeof motivation === 'string') maj.motivation = motivation
    const user = await User.findByIdAndUpdate(req.user.id, maj, { new: true }).select('-motDePasse')
    if (!user) return res.status(404).json({ message: 'Membre introuvable.' })
    return res.json({ message: 'Tes informations ont été mises à jour.', user })
  } catch (err) { return res.status(500).json({ message: 'Erreur lors de la mise à jour.', detail: err.message }) }
})

module.exports = router
