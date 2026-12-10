const express = require('express')
const User = require('../models/User')
const Session = require('../models/Session')
const Support = require('../models/Support')
const Question = require('../models/Question')
const Inscription = require('../models/Inscription')
const { auth, adminOnly } = require('../middleware/auth')

const router = express.Router()
router.get('/statistiques', auth, adminOnly, async (req, res) => {
  const [membres, sessions, supports, questionsOuvertes, enAttente] = await Promise.all([
    User.countDocuments({ statut: 'actif' }),
    Session.countDocuments({ statut: 'prevue' }),
    Support.countDocuments({ visible: true }),
    Question.countDocuments({ statut: 'ouverte' }),
    Inscription.countDocuments({ statut: 'en_attente' }),
  ])
  return res.json({ membres, sessions, supports, questionsOuvertes, enAttente })
})
module.exports = router
