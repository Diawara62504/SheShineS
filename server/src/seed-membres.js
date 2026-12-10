/* Seed des membres — V1 SheShineS.
   Usage : npm run seed:membres
   Lit server/data/membres.json (liste fournie par la porteuse du club) et
   crée un compte par fille, déjà actif : elles peuvent se connecter
   immédiatement avec leur pseudo et le mot de passe temporaire 12345678,
   puis le changer dans leur tableau de bord (Mon espace → Changer mon mot de
   passe). Les pseudonymes déjà existants sont ignorés (pas de doublon).
   NE PAS lancer sans la vraie liste : le fichier ne contient pour l'instant
   qu'un exemple, ignoré par ce script. */
require('dotenv').config()
const fs = require('fs')
const path = require('path')
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const User = require('./models/User')

const MOT_DE_PASSE_TEMPORAIRE = '12345678'
const POLES = ['Développement', 'Réseaux & Sécurité']
const NIVEAUX = ['L1', 'L2', 'L3']

async function main() {
  const fichier = path.join(__dirname, '..', 'data', 'membres.json')
  const brut = fs.readFileSync(fichier, 'utf8')
  const liste = JSON.parse(brut)
  if (!Array.isArray(liste)) throw new Error('membres.json doit contenir un tableau.')
  const entrees = liste.filter((e) => e && !e._exemple)
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/sheshines'
  await mongoose.connect(uri)

  const hash = await bcrypt.hash(MOT_DE_PASSE_TEMPORAIRE, 10)
  let crees = 0
  const ignores = []
  const invalides = []
  for (const e of entrees) {
    const pseudonyme = typeof e.pseudonyme === 'string' ? e.pseudonyme.trim() : ''
    const nomComplet = typeof e.nomComplet === 'string' ? e.nomComplet.trim() : ''
    if (!pseudonyme || !nomComplet) { invalides.push(pseudonyme || nomComplet || '(sans pseudo ni nom)'); continue }
    const pole = POLES.includes(e.pole) ? e.pole : 'Développement'
    const niveauLicence = NIVEAUX.includes(e.niveauLicence) ? e.niveauLicence : 'L1'
    const deja = await User.findOne({ pseudonyme: { $regex: `^${pseudonyme.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, $options: 'i' } })
    if (deja) { ignores.push(pseudonyme); continue }
    await User.create({
      pseudonyme, nomComplet,
      motDePasse: hash,
      departement: 'Informatique',
      niveauLicence,
      telephoneWhatsApp: e.telephoneWhatsApp || '',
      pole,
      role: 'member',
      statut: 'actif',
    })
    crees += 1
  }
  console.log(`Seed membres OK : ${crees} compte(s) créé(s), ${ignores.length} pseudo(s) déjà existant(s) ignoré(s), ${invalides.length} entrée(s) invalide(s).`)
  if (ignores.length) console.log('  Ignorés (déjà pris) :', ignores.join(', '))
  if (invalides.length) console.log('  Invalides (pseudo ou nom manquant) :', invalides.join(', '))
  console.log('  Toutes les nouvelles membres se connectent avec le mot de passe temporaire 12345678, à changer dans leur tableau de bord.')
  await mongoose.disconnect()
}

main().catch((err) => { console.error('Seed membres KO :', err.message); process.exit(1) })
