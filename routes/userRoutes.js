const express = require('express');
const router = express.Router();
const {
    registerUser, loginUser,
    getUserProfile, getAllUsers,
    getUserById, deleteUser,
    updatePassword, updateUserRole
} = require('../controllers/userController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

// Routes d'authentification publiques
router.post('/register', registerUser);
router.post('/login', loginUser);

// Route privee protegee par Token JWT
router.get('/profile', protect, getUserProfile);

// Exercice 1 : mise a jour securisee du mot de passe
router.put('/update-password', protect, updatePassword);

// Route reservee aux administrateurs (JWT valide + role admin requis)
router.get('/', protect, adminOnly, getAllUsers);

// Seance 3 : consultation d'un utilisateur (placee apres /profile)
router.get('/:id', getUserById);

// Seance 3 - Exercice 1 : suppression securisee (reservee aux administrateurs)
router.delete('/:id', protect, adminOnly, deleteUser);

// Exercice 2 : attribution du role admin (admin uniquement)
router.put('/:id/role', protect, adminOnly, updateUserRole);

module.exports = router;
