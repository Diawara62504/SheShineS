const mongoose = require('mongoose')

// Le pseudonyme est ce qui est affiché publiquement. Le nom complet reste privé (admin seulement).
const userSchema = new mongoose.Schema({
  pseudonyme: { type: String, required: true, unique: true, trim: true },
  nomComplet: { type: String, required: true, trim: true },
  email: { type: String, unique: true, sparse: true, lowercase: true, trim: true },
  motDePasse: { type: String, required: true, select: false },
  departement: { type: String, default: 'Informatique' },
  niveauLicence: { type: String, enum: ['L1', 'L2', 'L3'], default: 'L1' },
  telephoneWhatsApp: { type: String, trim: true },
  pole: { type: String, enum: ['Développement', 'Réseaux & Sécurité'], default: 'Développement' },
  niveauAnglais: { type: String, enum: ['A1', 'A2', 'B1', 'B2'], default: 'A1' },
  motivation: { type: String, default: '' },
  engagement: { type: Boolean, default: false },
  faitALabeLe: { type: Date },
  role: { type: String, enum: ['member', 'admin'], default: 'member' },
  statut: { type: String, enum: ['en_attente', 'actif', 'refuse', 'suspendu'], default: 'en_attente' },
  carnetProgression: { type: String, default: '' },
  dateInscription: { type: Date, default: Date.now },
})

module.exports = mongoose.model('User', userSchema)
