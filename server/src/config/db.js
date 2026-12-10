const mongoose = require('mongoose')

async function connectDB(uri) {
  if (!uri) { console.warn('[db] MONGODB_URI non défini — le serveur démarre sans base de données.'); return false }
  try {
    await mongoose.connect(uri)
    console.log('[db] MongoDB connecté')
    return true
  } catch (err) {
    console.warn('[db] MongoDB injoignable — le serveur démarre quand même :', err.message)
    return false
  }
}

function dbOk(req, res, next) {
  if (mongoose.connection.readyState !== 1) return res.status(503).json({ message: 'Base de données indisponible — vérifiez MONGODB_URI.' })
  return next()
}

module.exports = { connectDB, dbOk }
