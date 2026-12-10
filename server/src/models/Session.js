const mongoose = require('mongoose')

const sessionSchema = new mongoose.Schema({
  titre: { type: String, required: true },
  theme: { type: String, default: '' },
  description: { type: String, default: '' },
  date: { type: Date, required: true },
  heureDebut: { type: String, default: '17:00' },
  dureeMinutes: { type: Number, default: 90 },
  lieu: { type: String, default: 'En ligne' },
  animatrice: { type: String, default: '' },
  places: { type: Number, default: 40 },
  inscrites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  niveau: { type: String, enum: ['Tous', 'A1', 'A2', 'B1', 'B2'], default: 'Tous' },
  pole: { type: String, enum: ['Tronc commun', 'Développement', 'Réseaux & Sécurité', 'English Club'], default: 'Tronc commun' },
  statut: { type: String, enum: ['prevue', 'en_cours', 'terminee', 'annulee'], default: 'prevue' },
  supports: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Support' }],
})

module.exports = mongoose.model('Session', sessionSchema)
