import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';

export default function ArticleDetail() {
  const { id } = useParams(); // Lit :id dans l'URL (/articles/2 -> "2")
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  // Défi 1 (Séance 8) : bouton Supprimer réservé aux utilisateurs connectés
  const user = useSelector((state) => state.auth.user);
  // Séance 9 : synthèse Gemini
  const [synthese, setSynthese] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);

  useEffect(() => {
    async function fetchOne() {
      try {
        const res = await api.get(`/articles/${id}`); // GET ciblé
        setArticle(res.data);
      } catch {
        setArticle(null); // 404 ou serveur arrêté
      } finally {
        setLoading(false);
      }
    }
    fetchOne();
  }, [id]);

  // Défi 1 (Séance 7) : DELETE puis redirection vers la liste
  const handleDelete = async () => {
    await api.delete(`/articles/${id}`);
    navigate('/articles');
  };

  const handleResumer = async () => {
    try {
      setLoadingAI(true);
      const res = await api.post('/ai/summarize', { titre: article.titre, contenu: article.contenu });
      setSynthese(res.data); // { points: [string, string, string], tempsLecture: number }
    } catch {
      setSynthese(null);
    } finally {
      setLoadingAI(false);
    }
  };

  if (loading) return <p>Chargement...</p>;
  if (!article) return <p>Article introuvable.</p>;

  return (
    <article className="detail">
      <span className="badge">{article.categorie}</span>
      <h1>{article.titre}</h1>
      {article.auteur && <p><em>Par {article.auteur}</em></p>}
      <p>{article.contenu}</p>

      <button type="button" className="btn-ai" onClick={handleResumer} disabled={loadingAI}>
        {loadingAI ? 'Analyse en cours...' : 'Resumer en 3 points cles'}
      </button>
      {synthese && (
        <div className="synthese">
          <strong>Synthèse Express par Gemini ({synthese.tempsLecture} min de lecture)</strong>
          <ul>{synthese.points.map((pt, i) => <li key={i}>{pt}</li>)}</ul>
        </div>
      )}

      <div className="actions">
        <Link to="/articles">← Retour à la liste</Link>
        {user && <button className="btn-danger" onClick={handleDelete}>Supprimer</button>}
      </div>
    </article>
  );
}
