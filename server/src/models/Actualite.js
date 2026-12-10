const mongoose = require('mongoose')

// Actualité du club : annonce d'une formatrice, absence d'une étudiante,
// info du club, info tech, ou courte vidéo. Visible par toutes les membres.
const actualiteSchema = new mongoose.Schema({
  type: { type: String, enum: ['annonce_formatrice', 'absence_etudiante', 'info_club', 'info_tech', 'video'], required: true },
  titre: { type: String, default: '' },
  auteur: { type: String, required: true, trim: true },
  role: { type: String, enum: ['formatrice', 'etudiante', 'admin'], default: 'etudiante' },
  message: { type: String, required: true },
  raison: { type: String, default: '' },
  dateConcernee: { type: Date },
  url: { type: String, default: '' },
}, { timestamps: true })

module.exports = mongoose.model('Actualite', actualiteSchema)
