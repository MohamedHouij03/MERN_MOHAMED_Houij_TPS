import { useTheme } from '../context/ThemeContext';
import { useSelector } from 'react-redux';

export default function Navbar() {
    // Thème depuis le Context, compteur depuis le store Redux
    const { theme, toggleTheme } = useTheme();
    const totalCount = useSelector((state) => state.cart.totalCount);

    return (
        <nav className="navbar">
            <h1>TechStore MERN S6</h1>

            <button onClick={toggleTheme}>
                {theme === 'light' ? 'Mode Sombre' : 'Mode Clair'}
            </button>

            <span className="badge">🛒 {totalCount}</span>
        </nav>
    );
}
