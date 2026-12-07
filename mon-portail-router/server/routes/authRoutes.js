import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../middleware/authMiddleware.js';

const router = express.Router();
const users = [{
  id: 'u1', name: 'Etudiant Polytech', email: 'etudiant@polytecsousse.tn',
  passwordHash: bcrypt.hashSync('mern2026', 10), role: 'author'
}];

router.post('/login', async (req, res) => {
  const user = users.find((u) => u.email === req.body.email);
  if (!user || !(await bcrypt.compare(req.body.password, user.passwordHash)))
    return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
  const token = jwt.sign({ id: user.id, name: user.name, role: user.role }, JWT_SECRET, { expiresIn: '2h' });
  res.status(200).json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

// Défi 3 (Séance 8) : création d'un nouveau compte depuis la page /register
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Nom, email et mot de passe requis.' });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: 'Le mot de passe doit comporter au moins 6 caracteres.' });
  }
  if (users.some((u) => u.email === email)) {
    return res.status(409).json({ message: 'Cet email est deja utilise.' });
  }
  const user = {
    id: 'u' + (users.length + 1), name, email,
    passwordHash: await bcrypt.hash(password, 10), role: 'author'
  };
  users.push(user);
  res.status(201).json({ message: 'Compte cree avec succes.', user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

export default router;
