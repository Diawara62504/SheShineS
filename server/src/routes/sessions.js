const express = require('express')
const Session = require('../models/Session')
const { auth, adminOnly } = require('../middleware/auth')

const router = express.Router()
router.get('/', async (req, res) => {
  const sessions = await Session.find({ statut: { $ne: 'annulee' } }).sort({ date: 1 }).lean()
  return res.json(sessions)
})
router.get('/:id', async (req, res) => {
  const s = await Session.findById(req.params.id).lean()
  if (!s) return res.status(404).json({ message: 'Session introuvable.' })
  return res.json(s)
})
router.post('/', auth, adminOnly, async (req, res) => {
  const s = await Session.create(req.body)
  return res.status(201).json(s)
})
router.put('/:id', auth, adminOnly, async (req, res) => {
  const s = await Session.findByIdAndUpdate(req.params.id, req.body, { new: true })
  if (!s) return res.status(404).json({ message: 'Session introuvable.' })
  return res.json(s)
})
router.delete('/:id', auth, adminOnly, async (req, res) => {
  const s = await Session.findByIdAndUpdate(req.params.id, { statut: 'annulee' }, { new: true })
  if (!s) return res.status(404).json({ message: 'Session introuvable.' })
  return res.json(s)
})
router.post('/:id/inscrire', auth, async (req, res) => {
  const s = await Session.findByIdAndUpdate(req.params.id, { $addToSet: { inscrites: req.user.id } }, { new: true })
  if (!s) return res.status(404).json({ message: 'Session introuvable.' })
  return res.json(s)
})
module.exports = router
