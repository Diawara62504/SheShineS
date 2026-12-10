const express = require('express')
const Support = require('../models/Support')
const Question = require('../models/Question')
const { auth, adminOnly } = require('../middleware/auth')

const router = express.Router()
router.get('/', auth, async (req, res) => {
  const filtre = { visible: true }
  if (req.query.niveau) filtre.niveau = req.query.niveau
  if (req.query.session) filtre.session = req.query.session
  return res.json(await Support.find(filtre).sort({ dateDepot: -1 }).lean())
})
router.get('/:id', auth, async (req, res) => {
  const s = await Support.findById(req.params.id).lean()
  if (!s) return res.status(404).json({ message: 'Support introuvable.' })
  return res.json(s)
})
router.post('/', auth, adminOnly, async (req, res) => {
  const s = await Support.create(req.body)
  return res.status(201).json(s)
})
router.put('/:id', auth, adminOnly, async (req, res) => {
  const s = await Support.findByIdAndUpdate(req.params.id, req.body, { new: true })
  if (!s) return res.status(404).json({ message: 'Support introuvable.' })
  return res.json(s)
})
router.delete('/:id', auth, adminOnly, async (req, res) => {
  const s = await Support.findByIdAndUpdate(req.params.id, { visible: false }, { new: true })
  if (!s) return res.status(404).json({ message: 'Support introuvable.' })
  return res.json(s)
})
// Questions filées par support
router.get('/:id/questions', auth, async (req, res) => {
  const qs = await Question.find({ support: req.params.id, statut: { $ne: 'moderee' } })
    .populate('auteur', 'pseudonyme').populate('reponses.auteur', 'pseudonyme').sort({ date: 1 }).lean()
  return res.json(qs)
})
router.post('/:id/questions', auth, async (req, res) => {
  const q = await Question.create({ support: req.params.id, auteur: req.user.id, passage: req.body.passage || '', texte: req.body.texte })
  return res.status(201).json(q)
})
module.exports = router
