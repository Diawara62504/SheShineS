const jwt = require('jsonwebtoken')
const User = require('../models/User')

function auth(req, res, next) {
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : null
  if (!token) return res.status(401).json({ message: 'Authentification requise.' })
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret-change-moi')
    return next()
  } catch { return res.status(401).json({ message: 'Session invalide ou expirée.' }) }
}

async function adminOnly(req, res, next) {
  if (req.user?.role === 'admin') return next()
  // Vérification en base si le token ne porte pas le rôle
  const u = req.user?.id ? await User.findById(req.user.id).lean() : null
  if (u?.role === 'admin') return next()
  return res.status(403).json({ message: 'Réservé aux administratrices.' })
}

module.exports = { auth, adminOnly }
