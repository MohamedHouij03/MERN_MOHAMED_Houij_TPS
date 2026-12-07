const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const articleRoutes = require('./routes/articleRoutes');
const userRoutes = require('./routes/userRoutes');

// Chargement des variables d'environnement (.env)
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware pour parser le corps des requetes en JSON
app.use(express.json());

// Montage des routeurs modulaires
app.use('/api/articles', articleRoutes);
app.use('/api/users', userRoutes);

// Route d'accueil pour tester le statut general du serveur (Seance 2)
app.get('/', (req, res) => {
    res.json({ message: "API du Blog - Serveur Modulaire Opérationnel (SoC)" });
});

// Seance 1 - Exercice 1 : GET /about
app.get('/about', (req, res) => {
    res.json({ application: "API du blog", auteur: 'Mohamed Houij', version: '1.0.0' });
});

// Seance 1 - Exercice 1 : POST /contact
app.post('/contact', (req, res) => {
    const { email, message } = req.body;

    if (!email || !message) {
        return res.status(400).json({ error: "L'email et le message sont obligatoires" });
    }

    res.status(200).json({ message: 'Merci, votre message a bien été reçu' });
});

// Connexion asynchrone a MongoDB Atlas puis demarrage de l'ecoute
(async () => {
    try {
        // 1. Etablissement de la connexion distante
        await connectDB(process.env.MONGODB_URI);

        // 2. Demarrage de l'ecoute du serveur HTTP
        app.listen(PORT, () => {
            console.log(`Serveur MERN en ecoute sur http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error('Erreur critique de demarrage du serveur :', err.message);
        process.exit(1);
    }
})();
