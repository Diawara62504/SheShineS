const mongoose = require('mongoose')

// Q&A filée par support : une question cite le passage non compris,
// les réponses sont visibles par toutes les membres du club.
const reponseSchema = new mongoose.Schema({
  auteur: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  texte: { type: String, required: true },
  estAnimatrice: { type: Boolean, default: false },
  date: { type: Date, default: Date.now },
})

const questionSchema = new mongoose.Schema({
  support: { type: mongoose.Schema.Types.ObjectId, ref: 'Support', required: true },
  auteur: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  passage: { type: String, default: '' },
  texte: { type: String, required: true },
  reponses: [reponseSchema],
  statut: { type: String, enum: ['ouverte', 'resolue', 'moderee'], default: 'ouverte' },
  date: { type: Date, default: Date.now },
})

module.exports = mongoose.model('Question', questionSchema)
