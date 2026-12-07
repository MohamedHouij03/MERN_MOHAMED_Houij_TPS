import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { hideToast } from '../redux/uiSlice';

// Défi 3 : notification verte visible pendant 3 secondes
export default function NotificationToast() {
  const { message, visible, id } = useSelector((state) => state.ui);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!visible) return;
    // Chaque nouveau toast (nouvel id) relance un minuteur complet de 3 s
    const timer = setTimeout(() => dispatch(hideToast()), 3000);
    return () => clearTimeout(timer);
  }, [id, visible, dispatch]);

  if (!visible) return null;

  return (
    <div className="toast" role="status">
      {message}
    </div>
  );
}
