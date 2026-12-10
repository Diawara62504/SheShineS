const express = require('express')
const Actualite = require('../models/Actualite')
const { auth } = require('../middleware/auth')

const router = express.Router()

// Lecture publique pour les membres : tout le club voit les actualités.
// ?depuis=ISO : seulement les actualités plus récentes que cette date
// (sert au compteur de notifications : la cloche de la navbar).
router.get('/', async (req, res) => {
  const filtre = {}
  if (req.query.depuis) {
    const d = new Date(req.query.depuis)
    if (!Number.isNaN(d.getTime())) filtre.createdAt = { $gt: d }
  }
  const actus = await Actualite.find(filtre).sort({ createdAt: -1 }).lean()
  return res.json(actus)
})

// Publication par une membre connectée (formatrice ou étudiante).
router.post('/', auth, async (req, res) => {
  const { type, titre, message, raison, dateConcernee, url } = req.body
  if (!type || !message) return res.status(400).json({ message: 'Type et message sont obligatoires.' })
  const auteur = (req.body.auteur || req.user?.pseudonyme || 'Membre').toString().trim()
  const role = ['formatrice', 'etudiante', 'admin'].includes(req.body.role)
    ? req.body.role
    : (req.user?.role === 'admin' ? 'admin' : 'etudiante')
  const a = await Actualite.create({
    type,
    titre: titre || '',
    auteur,
    role,
    message,
    raison: raison || '',
    dateConcernee: dateConcernee ? new Date(dateConcernee) : undefined,
    url: url || '',
  })
  return res.status(201).json(a)
})

module.exports = router
