import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function ArticleCreate() {
  const [titre, setTitre] = useState('');
  const [categorie, setCategorie] = useState('Architecture');
  const [contenu, setContenu] = useState('');
  const [erreur, setErreur] = useState('');
  // Séance 9 : assistant Gemini
  const [loadingAI, setLoadingAI] = useState(false);
  const [ton, setTon] = useState('Academique'); // Défi 1 (Séance 9)
  const navigate = useNavigate();

  // L'intercepteur Axios (Séance 8) lit store.getState().auth.token automatiquement !
  const handleGenererIA = async () => {
    if (!titre.trim()) return setErreur("Saisissez d'abord un titre.");
    try {
      setErreur('');
      setLoadingAI(true);
      const res = await api.post('/ai/draft', { titre, ton });
      setContenu(res.data.brouillon);
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur assistant Gemini.');
    } finally {
      setLoadingAI(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // Empêche le rechargement HTML du formulaire
    if (!titre.trim() || !contenu.trim()) return;

    try {
      // 1. Envoie le nouvel article au serveur Express (POST -> 201)
      await api.post('/articles', { titre, categorie, contenu });
      // 2. Redirige vers la liste (qui recharge les articles via GET)
      navigate('/articles');
    } catch (err) {
      setErreur(err.response?.data?.message || "Échec de la publication : le serveur Express (port 5000) ne répond pas.");
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Publier un Nouvel Article</h2>

      <label>
        Titre de l'article
        <input value={titre} onChange={(e) => setTitre(e.target.value)} required />
      </label>

      <label>
        Catégorie
        <select value={categorie} onChange={(e) => setCategorie(e.target.value)}>
          <option>Architecture</option>
          <option>Front-End</option>
          <option>Back-End</option>
        </select>
      </label>

      <label>
        Ton du brouillon (Gemini)
        <select value={ton} onChange={(e) => setTon(e.target.value)}>
          <option value="Academique">Académique</option>
          <option value="Vulgarisation">Vulgarisation</option>
          <option value="Synthetique">Synthétique</option>
        </select>
      </label>

      <button type="button" className="btn-ai" onClick={handleGenererIA} disabled={loadingAI}>
        {loadingAI ? 'Generation Gemini...' : 'Generer brouillon (Gemini)'}
      </button>

      <label>
        Contenu
        <textarea rows="5" value={contenu} onChange={(e) => setContenu(e.target.value)} required />
      </label>

      {erreur && <div className="error">{erreur}</div>}

      <div className="actions">
        <button type="button" className="btn" onClick={() => navigate('/articles')}>Annuler</button>
        <button type="submit" className="btn-primary">Enregistrer & Publier</button>
      </div>
    </form>
  );
}
