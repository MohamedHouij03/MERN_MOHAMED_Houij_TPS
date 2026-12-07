import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const CATEGORIES = ['Tous', 'Architecture', 'Front-End', 'Back-End'];

export default function ArticleList() {
  // 1. Le triptyque d'état (articles toujours initialisé avec [])
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Défi 2 : catégorie sélectionnée (état local)
  const [categorieActive, setCategorieActive] = useState('Tous');

  // 2. Requête GET au montage ([] = une seule fois)
  useEffect(() => {
    async function fetchArticles() {
      try {
        setLoading(true);
        const res = await api.get('/articles');
        setArticles(res.data); // Axios place le JSON reçu dans res.data
      } catch (err) {
        setError('Impossible de contacter le serveur Express (port 5000).');
      } finally {
        setLoading(false); // Dans tous les cas
      }
    }
    fetchArticles();
  }, []);

  // 3. Gardes d'affichage
  if (loading) return <p>Chargement des articles depuis Express...</p>;
  if (error) return <div className="error">Erreur : {error}</div>;

  // Défi 2 : filtrage côté client, sans nouvelle requête
  const articlesFiltres =
    categorieActive === 'Tous'
      ? articles
      : articles.filter((a) => a.categorie === categorieActive);

  // 4. Affichage une fois les données reçues
  return (
    <div>
      <div className="list-header">
        <h2>Catalogue des Articles ({articlesFiltres.length})</h2>
        <Link to="/nouveau" className="btn-primary">+ Nouvel Article</Link>
      </div>

      <div className="filters">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={cat === categorieActive ? 'filter active' : 'filter'}
            onClick={() => setCategorieActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="card-grid">
        {articlesFiltres.map((article) => (
          <div key={article.id} className="card">
            <span className="badge">{article.categorie}</span>
            <h3>{article.titre}</h3>
            <p>{article.contenu}</p>
            {/* Lien dynamique vers la route /articles/:id */}
            <Link to={`/articles/${article.id}`}>Lire le détail →</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
