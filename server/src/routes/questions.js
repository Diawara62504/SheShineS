const express = require('express')
const Question = require('../models/Question')
const User = require('../models/User')
const { auth, adminOnly } = require('../middleware/auth')

const router = express.Router()
router.post('/:id/reponses', auth, async (req, res) => {
  const moi = await User.findById(req.user.id).lean()
  const q = await Question.findByIdAndUpdate(req.params.id,
    { $push: { reponses: { auteur: req.user.id, texte: req.body.texte, estAnimatrice: moi?.role === 'admin' } } }, { new: true })
    .populate('auteur', 'pseudonyme').populate('reponses.auteur', 'pseudonyme')
  if (!q) return res.status(404).json({ message: 'Question introuvable.' })
  return res.json(q)
})
router.put('/:id/resoudre', auth, async (req, res) => {
  const q = await Question.findByIdAndUpdate(req.params.id, { statut: 'resolue' }, { new: true })
  if (!q) return res.status(404).json({ message: 'Question introuvable.' })
  return res.json(q)
})
router.put('/:id/moderer', auth, adminOnly, async (req, res) => {
  const q = await Question.findByIdAndUpdate(req.params.id, { statut: 'moderee' }, { new: true })
  if (!q) return res.status(404).json({ message: 'Question introuvable.' })
  return res.json(q)
})
module.exports = router
