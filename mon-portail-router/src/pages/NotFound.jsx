import { Link, useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <h2>404 — Page introuvable</h2>
      <p>Cette adresse ne correspond à aucune route de l'application.</p>
      <div className="actions">
        {/* Défi 3 : revenir à l'écran précédent de l'historique */}
        <button className="btn" onClick={() => navigate(-1)}>← Retour</button>
        <Link to="/" className="btn-primary">Accueil</Link>
      </div>
    </section>
  );
}
