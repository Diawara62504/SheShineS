const express = require('express')
const Inscription = require('../models/Inscription')
const User = require('../models/User')
const { auth, adminOnly } = require('../middleware/auth')

const router = express.Router()
router.get('/', auth, adminOnly, async (req, res) => {
  return res.json(await Inscription.find({ statut: 'en_attente' }).sort({ dateDemande: 1 }).lean())
})
router.put('/:id/valider', auth, adminOnly, async (req, res) => {
  const acceptee = req.body.acceptee === true
  const ins = await Inscription.findByIdAndUpdate(req.params.id, { statut: acceptee ? 'acceptee' : 'refusee' }, { new: true })
  if (!ins) return res.status(404).json({ message: 'Demande introuvable.' })
  if (ins.user) await User.findByIdAndUpdate(ins.user, { statut: acceptee ? 'actif' : 'refuse' })
  return res.json(ins)
})
module.exports = router
