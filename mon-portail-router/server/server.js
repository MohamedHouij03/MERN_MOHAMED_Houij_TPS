import 'dotenv/config'; // Ligne 1 : charge JWT_SECRET, GEMINI_API_KEY, CORS_ORIGINS... depuis .env
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js'; // Routeur Auth (Séance 8)
import aiRoutes from './routes/aiRoutes.js'; // Routeur IA (Séance 9)
import { protect } from './middleware/authMiddleware.js';

const app = express();
const PORT = process.env.PORT || 5000;

// 1. CORS dynamique : autorise localhost en dev + l'URL Vercel en production
//    -> déclaré AVANT les routes
const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',').map((o) => o.trim());

app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    return cb(new Error('Origine bloquee par CORS_ORIGINS'));
  }
}));
app.use(express.json());

// Connexion MongoDB Atlas facultative (si MONGO_URI est renseignée)
if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Connexion a MongoDB Atlas reussie'))
    .catch((err) => console.error('Erreur MongoDB :', err.message));
}

// Routeurs modulaires
app.use('/api/auth', authRoutes); // Expose POST /api/auth/login et /api/auth/register
app.use('/api/ai', aiRoutes); // Expose POST /api/ai/draft et /api/ai/summarize

// 2. Sonde de disponibilité vérifiée par Render à chaque déploiement
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    database: process.env.MONGO_URI
      ? (mongoose.connection.readyState === 1 ? 'connected' : 'connecting')
      : 'memory-demo',
    uptimeSeconds: Math.floor(process.uptime())
  });
});

// Données en mémoire (remises à zéro à chaque redémarrage du serveur)
let articles = [
  {
    id: 1,
    titre: 'Architecture 3-Tiers React, Express & MongoDB',
    categorie: 'Architecture',
    contenu: 'La séparation stricte entre le client SPA, le serveur API et la base de données garantit maintenabilité et sécurité.',
  },
  {
    id: 2,
    titre: 'Navigation SPA avec React Router v6',
    categorie: 'Front-End',
    contenu: 'BrowserRouter, Routes, Outlet et NavLink permettent de changer de page sans recharger le navigateur.',
  },
  {
    id: 3,
    titre: 'Politique CORS entre localhost:5173 et :5000',
    categorie: 'Back-End',
    contenu: 'Le navigateur bloque les appels entre origines différentes tant que le serveur ne renvoie pas Access-Control-Allow-Origin.',
  },
  {
    id: 4,
    titre: 'Axios : instance centralisée et async/await',
    categorie: 'Front-End',
    contenu: 'axios.create() évite de répéter la baseURL et place automatiquement le JSON reçu dans res.data.',
  },
];
let nextId = 5;

// 3. Routes REST exposées (lecture publique)
app.get('/api/articles', (req, res) => res.status(200).json(articles));

app.get('/api/articles/:id', (req, res) => {
  const article = articles.find((a) => a.id === Number(req.params.id));
  if (!article) return res.status(404).json({ message: 'Article introuvable' });
  res.status(200).json(article);
});

// Route privée protégée (Séance 8) : l'auteur est signé par Express avec req.user.name
app.post('/api/articles', protect, (req, res) => {
  const { titre, categorie, contenu } = req.body;
  if (!titre?.trim() || !contenu?.trim()) {
    return res.status(400).json({ message: 'Titre et contenu obligatoires' });
  }
  const article = { id: nextId++, titre, categorie: categorie || 'Architecture', contenu, auteur: req.user.name };
  articles.push(article);
  res.status(201).json(article);
});

// Défi 1 (Séance 7) : suppression, protégée par JWT (Séance 8)
app.delete('/api/articles/:id', protect, (req, res) => {
  const id = Number(req.params.id);
  if (!articles.some((a) => a.id === id)) {
    return res.status(404).json({ message: 'Article introuvable' });
  }
  articles = articles.filter((a) => a.id !== id);
  res.status(200).json({ message: 'Article supprimé', id });
});

app.listen(PORT, () => {
  console.log(`API Express prête sur http://localhost:${PORT}/api/articles`);
});
