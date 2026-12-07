import { Link } from 'react-router-dom';

export default function Accueil() {
  return (
    <section className="hero">
      <h2>Portail de Recherche & Publications MERN</h2>
      <p>
        Bienvenue sur la plateforme Single Page Application (SPA). Naviguez instantanément
        entre le catalogue d'articles, leur détail et le formulaire de publication,
        sans rechargement de page.
      </p>
      <div className="actions">
        <Link to="/articles" className="btn-primary">Explorer les Articles →</Link>
        <Link to="/nouveau" className="btn">Publier un Article</Link>
      </div>
    </section>
  );
}
