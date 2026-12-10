# SheShineS — Site web du club

Club des étudiantes en informatique, L1 à L3, Université de Labé.
Slogan : « She ShineS in her own way » — Briller de sa propre façon.
Adhésion gratuite. Solidarité, Transmission, Discipline, Excellence, Confiance.

Sessions : lundi, mardi et mercredi, 17h00–18h30 (lundi Développement,
mardi English Club (formatrice à confirmer), mercredi Réseaux & Sécurité).
Programme 2026–2027 en 5 phases, tronc commun de décembre 2026 à janvier 2027,
puis spécialisation en février 2027 (Développement ou Réseaux & Sécurité), projets en mai–juin 2027,
évaluation et certificat en juillet 2027.

> Note : chaque module du tronc commun demande 2 à 4 sessions (~14-15 semaines),
> la spécialisation est confirmée en février 2027 (décision du 10 décembre 2026).
> Le site affiche le calendrier adopté des 7 semaines ; le détail semaine par semaine de février a été retiré le 10 décembre 2026 à la demande de la porteuse.

## Marque (exacte)

Blanc `#FFFFFF`, vert profond `#075B35`, vert lumineux `#8CCF20`.
Fond blanc partout : vert réservé aux éléments clés (navbar, boutons, footer), lime en petit accent uniquement.
Typographie : Playfair Display. Aucune photo de visage, aucune photo de stock :
emblème, courbes abstraites, initiales uniquement. Logo : `logo.png` /
`client/src/assets/logo.png`.

## Stack

- **Client :** React + Vite, react-router-dom, CSS maison
- **Serveur :** Node.js / Express, Mongoose (MongoDB), JWT, bcryptjs

## Lancer le projet

### Serveur

```bash
cd server
cp .env.example .env   # renseigner MONGODB_URI et JWT_SECRET
npm install
npm run seed           # 1 admin + 12 sessions du tronc commun + 3 supports (nécessite MongoDB)
npm run dev            # http://localhost:5000 — GET /api/sante
```

Sans MongoDB, le serveur démarre quand même et journalise un avertissement ;
les routes de données renvoient alors une erreur 503 explicite.

### Client

```bash
cd client
npm install
npm run dev            # http://localhost:5173
npm run build          # build de production (vérifié)
```

Le client appelle l'API via `VITE_API_URL` (défaut : `http://localhost:5000/api`,
proxy Vite `/api` en dev). Sans serveur, les pages publiques affichent le
calendrier réel en fallback et l'indiquent ; l'espace membre nécessite le serveur.

## Compte de démonstration (seed)

- Admin : pseudo `Admin` / `Admin123!` (à changer en production) — connexion par pseudo + mot de passe, pas d'e-mail.
- Les inscriptions publiques créent un compte `en_attente`, à valider par l'admin.

## Pré-inscrire les membres (V1)

```bash
cd server
# Remplir data/membres.json avec la liste des filles (nomComplet, pseudonyme,
# niveauLicence, pole, telephoneWhatsApp) — pour l'instant un exemple seulement.
npm run seed:membres   # comptes member déjà actifs, mot de passe temporaire 12345678
```

Chaque fille se connecte ensuite avec son pseudo et `12345678`, puis change
son mot de passe dans son tableau de bord (Mon espace → Changer mon mot de passe).
Le seed ignore les pseudonymes déjà pris et affiche le nombre de comptes créés.

## V1 — ce qui est livré (10 décembre 2026)

- **Connexion par pseudo + mot de passe**, pseudo obligatoire à l'inscription, aucun champ e-mail.
- **Formulaires avec un peu de peps** : bandeau dégradé doux, carte en verre, icônes par champ, focus lumineux.
- **Changement de mot de passe** dans le tableau de bord (`POST /api/auth/mot-de-passe`).
- **Actualités organisées** : plus récentes d'abord, sections par catégorie, badge « Nouveau » (< 7 jours) ; **notifications** : cloche dans la navbar avec le nombre de nouveautés, effacée en visitant Actualités ; publication par l'admin depuis son tableau de bord.
- **Salon du club** (`/salon`, membres connectées) : discussion comme un groupe WhatsApp, actualisation toutes les 5 s, 500 caractères max.
- **Responsivité** : menu mobile « ☰ Menu », formulaires pleine largeur, aucun débordement horizontal à 360 px.

## Structure

```
client/src/
  pages/       Accueil, Apropos, Programme, Sessions, Formatrices, Actualites,
               Inscription, Connexion, EspaceMembre, Salon, Supports, SupportDetail, Admin
  components/  Navbar (cloche de notification + menu mobile), Footer, Reveal, SessionTicket, QuestionThread, Paillettes
  hooks/       useApi (fetch API + token JWT + calendrier réel en fallback)
  styles/      design-system.css
server/src/
  models/      User, Session, Support, Question, Inscription, Actualite, Message
  routes/      auth, sessions, supports, questions, inscriptions, admin, actualites, chat
  middleware/  auth (JWT + adminOnly)
  config/db.js, seed.js, seed-membres.js, index.js
server/data/   membres.json (liste des filles à pré-inscrire — exemple seulement)
```

Document complet : `DOCUMENT-DEVELOPPEMENT-SheShineS.md`.
