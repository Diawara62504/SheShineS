const mongoose = require('mongoose')

// Demande d'adhésion (formulaire public). Champs du formulaire officiel :
// Nom complet, Département, Niveau/Licence, Téléphone WhatsApp, Email facultatif,
// Pôle choisi (Développement ou Réseaux & Sécurité), engagement,
// "Fait à Labé, le ___", signature "Lu et approuvé".
const inscriptionSchema = new mongoose.Schema({
  nomComplet: { type: String, required: true, trim: true },
  departement: { type: String, default: 'Informatique' },
  niveauLicence: { type: String, enum: ['L1', 'L2', 'L3'], default: 'L1' },
  telephoneWhatsApp: { type: String, required: true, trim: true },
  email: { type: String, lowercase: true, trim: true, default: '' },
  pole: { type: String, enum: ['Développement', 'Réseaux & Sécurité'], required: true },
  motivation: { type: String, default: '' },
  engagement: { type: Boolean, default: false },
  faitALabeLe: { type: Date },
  signature: { type: String, default: 'Lu et approuvé' },
  statut: { type: String, enum: ['en_attente', 'acceptee', 'refusee'], default: 'en_attente' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  dateDemande: { type: Date, default: Date.now },
})

module.exports = mongoose.model('Inscription', inscriptionSchema)
