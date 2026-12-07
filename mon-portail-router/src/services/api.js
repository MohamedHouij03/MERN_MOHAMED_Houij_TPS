import axios from 'axios';
import { store } from '../redux/store';
import { logout } from '../redux/authSlice';

// Une seule fois, dans un module dédié : toutes les pages réutilisent cette instance
// Séance 9 : URL d'API dynamique (Vercel) avec repli sur localhost en développement
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// ETAPE 2 (Séance 8) : Intercepteur execute automatiquement avant chaque requete HTTP
api.interceptors.request.use((config) => {
  const token = store.getState().auth.token || localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config; // Indispensable : retourne la configuration modifiee a Axios
});

// Défi 2 (Séance 8) : déconnexion automatique sur erreur 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Seulement si une session existait (un échec de /login ne doit pas recharger la page)
    if (error.response?.status === 401 && store.getState().auth.token) {
      store.dispatch(logout());
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
