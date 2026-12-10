const mongoose = require('mongoose')

const supportSchema = new mongoose.Schema({
  titre: { type: String, required: true },
  description: { type: String, default: '' },
  type: { type: String, enum: ['pdf', 'video', 'lien', 'exercice', 'audio'], default: 'pdf' },
  url: { type: String, default: '' },
  niveau: { type: String, enum: ['Tous', 'A1', 'A2', 'B1', 'B2'], default: 'Tous' },
  session: { type: mongoose.Schema.Types.ObjectId, ref: 'Session' },
  auteur: { type: String, default: '' },
  dateDepot: { type: Date, default: Date.now },
  visible: { type: Boolean, default: true },
})

module.exports = mongoose.model('Support', supportSchema)
