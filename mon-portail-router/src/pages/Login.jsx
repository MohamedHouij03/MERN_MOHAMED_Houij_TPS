import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

export default function Login() {
  const [email, setEmail] = useState('etudiant@polytecsousse.tn');
  const [password, setPassword] = useState('mern2026');
  const [erreur, setErreur] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      const res = await api.post('/auth/login', { email, password });
      // Envoie { token, user } au reducer authSlice (visible dans Redux DevTools!)
      dispatch(loginSuccess({ token: res.data.token, user: res.data.user }));
      navigate('/articles');
    } catch (err) {
      setErreur(err.response?.data?.message || 'Identifiants invalides.');
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Connexion</h2>

      <label>
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </label>

      <label>
        Mot de passe
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      </label>

      {erreur && <div className="error">{erreur}</div>}

      <div className="actions">
        <Link to="/register" className="btn">Créer un compte</Link>
        <button type="submit" className="btn-primary">Se connecter</button>
      </div>
    </form>
  );
}
