import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

// Défi 3 (Séance 8) : création d'un nouveau compte via POST /api/auth/register
export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      await api.post('/auth/register', { name, email, password });
      // Compte créé : l'utilisateur se connecte ensuite avec ses identifiants
      navigate('/login');
    } catch (err) {
      setErreur(err.response?.data?.message || "Échec de l'inscription.");
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Créer un compte</h2>

      <label>
        Nom
        <input value={name} onChange={(e) => setName(e.target.value)} required />
      </label>

      <label>
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </label>

      <label>
        Mot de passe (6 caractères min.)
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      </label>

      {erreur && <div className="error">{erreur}</div>}

      <div className="actions">
        <Link to="/login" className="btn">J'ai déjà un compte</Link>
        <button type="submit" className="btn-primary">S'inscrire</button>
      </div>
    </form>
  );
}
