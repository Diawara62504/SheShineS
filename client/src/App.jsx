import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Accueil from './pages/Accueil.jsx'
import Apropos from './pages/Apropos.jsx'
import Programme from './pages/Programme.jsx'
import Sessions from './pages/Sessions.jsx'
import Inscription from './pages/Inscription.jsx'
import Connexion from './pages/Connexion.jsx'
import EspaceMembre from './pages/EspaceMembre.jsx'
import Supports from './pages/Supports.jsx'
import SupportDetail from './pages/SupportDetail.jsx'
import Admin from './pages/Admin.jsx'
import Formatrices from './pages/Formatrices.jsx'
import Actualites from './pages/Actualites.jsx'
import Salon from './pages/Salon.jsx'
import Paillettes from './components/Paillettes.jsx'
import { getToken } from './hooks/useApi.js'

function Prive({ children }) {
  return getToken() ? children : <Navigate to="/connexion" replace />
}

export default function App() {
  return (
    <div className="app">
      <Paillettes />
      <Navbar />
      <main className="page">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/a-propos" element={<Apropos />} />
          <Route path="/programme" element={<Programme />} />
          <Route path="/sessions" element={<Sessions />} />
          <Route path="/formatrices" element={<Formatrices />} />
          <Route path="/actualites" element={<Actualites />} />
          <Route path="/inscription" element={<Inscription />} />
          <Route path="/connexion" element={<Connexion />} />
          <Route path="/espace" element={<Prive><EspaceMembre /></Prive>} />
          <Route path="/salon" element={<Prive><Salon /></Prive>} />
          <Route path="/supports" element={<Prive><Supports /></Prive>} />
          <Route path="/supports/:id" element={<Prive><SupportDetail /></Prive>} />
          <Route path="/admin" element={<Prive><Admin /></Prive>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
