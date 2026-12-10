const express = require('express')
const Message = require('../models/Message')
const User = require('../models/User')
const { auth } = require('../middleware/auth')

const router = express.Router()

// Salon réservé aux membres actives : on vérifie le statut en base,
// pas seulement le token (un compte en attente ne peut pas écrire).
async function membreActive(req, res, next) {
  const u = await User.findById(req.user?.id).lean()
  if (!u) return res.status(401).json({ message: 'Membre introuvable.' })
  if (u.statut !== 'actif') return res.status(403).json({ message: 'Ton compte doit être validé par une administratrice pour écrire dans le Salon.' })
  req.membre = u
  return next()
}

// Les 50 derniers messages, du plus ancien au plus récent (lecture du salon).
router.get('/messages', auth, membreActive, async (req, res) => {
  const messages = await Message.find({}).sort({ createdAt: -1 }).limit(50).lean()
  return res.json(messages.reverse())
})

// Écrire un message dans le Salon (500 caractères maximum).
router.post('/messages', auth, membreActive, async (req, res) => {
  const contenu = typeof req.body?.contenu === 'string' ? req.body.contenu.trim() : ''
  if (!contenu) return res.status(400).json({ message: 'Écris un message avant d’envoyer.' })
  if (contenu.length > 500) return res.status(400).json({ message: 'Message trop long : 500 caractères maximum.' })
  const m = await Message.create({ auteur: req.membre.pseudonyme, user: req.membre._id, contenu })
  return res.status(201).json(m)
})

module.exports = router
