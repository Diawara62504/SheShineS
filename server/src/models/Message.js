const mongoose = require('mongoose')

// Message du Salon — le salon du club, comme un groupe WhatsApp :
// toutes les membres inscrites peuvent y écrire, tout le club voit.
// L'auteur est affiché par son pseudonyme (jamais le nom complet).
const messageSchema = new mongoose.Schema({
  auteur: { type: String, required: true, trim: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  contenu: { type: String, required: true, trim: true, maxlength: 500 },
}, { timestamps: true })

module.exports = mongoose.model('Message', messageSchema)
