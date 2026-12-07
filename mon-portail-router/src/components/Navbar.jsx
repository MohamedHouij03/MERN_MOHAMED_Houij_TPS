import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

// isActive (fourni par NavLink) allume l'onglet de la page courante
const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

export default function Navbar() {
  // Séance 8 : lire state.auth.user et dispatcher logout()
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <h1>Polytech Portal -- MERN S7</h1>
        <nav>
          {/* "end" évite qu'Accueil reste actif sur /articles */}
          <NavLink to="/" end className={linkClass}>Accueil</NavLink>
          <NavLink to="/articles" className={linkClass}>Articles (API)</NavLink>
          <NavLink to="/nouveau" className={linkClass}>+ Publier</NavLink>
          {user ? (
            <button className="nav-link" onClick={() => { dispatch(logout()); navigate('/login'); }}>
              Deconnexion ({user.name})
            </button>
          ) : (
            <NavLink to="/login" className={linkClass}>Connexion</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
