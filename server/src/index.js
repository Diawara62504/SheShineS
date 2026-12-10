require('dotenv').config()
const express = require('express')
const cors = require('cors')
const { connectDB, dbOk } = require('./config/db')

const app = express()
app.use(cors())
app.use(express.json())

app.get('/api/sante', (req, res) => res.json({ ok: true, service: 'sheshines', date: new Date().toISOString() }))

// Toutes les routes de données exigent une base joignable (sauf /api/sante).
app.use('/api', dbOk)
app.use('/api/auth', require('./routes/auth'))
app.use('/api/sessions', require('./routes/sessions'))
app.use('/api/supports', require('./routes/supports'))
app.use('/api/questions', require('./routes/questions'))
app.use('/api/inscriptions', require('./routes/inscriptions'))
app.use('/api/actualites', require('./routes/actualites'))
app.use('/api/admin', require('./routes/admin'))
app.use('/api/chat', require('./routes/chat'))

app.use((req, res) => res.status(404).json({ message: 'Route introuvable.' }))
app.use((err, req, res, next) => { console.error(err); return res.status(500).json({ message: 'Erreur serveur.' }) })

const PORT = process.env.PORT || 5000
// La connexion Mongo ne bloque pas l'écoute : sans base, /api/sante répond
// et les routes de données renvoient 503 explicite (voir middleware dbOk).
connectDB(process.env.MONGODB_URI).catch(() => {})
app.listen(PORT, () => console.log(`SheShineS API : http://localhost:${PORT} — GET /api/sante`))
