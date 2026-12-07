import React, { useState, useEffect } from 'react';

// Défi 1 : bornes limites du compteur
const MAX = 50;
const MIN = -50;

export default function Counter() {
  // 1. Initialisation de count depuis le localStorage (si existant, sinon 0)
  const [count, setCount] = useState(() => {
    const sauvegarde = localStorage.getItem('mon_compteur_valeur');
    return sauvegarde !== null ? parseInt(sauvegarde, 10) : 0;
  });
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState('Aucun clic pour le moment');
  const [totalClics, setTotalClics] = useState(0);
  // Défi 2 : restauration de l'historique depuis le localStorage
  const [historique, setHistorique] = useState(() => {
    const sauvegarde = localStorage.getItem('mon_compteur_historique');
    return sauvegarde !== null ? JSON.parse(sauvegarde) : [];
  });

  // 2. EFFET A : Synchroniser le titre de l'onglet du navigateur
  useEffect(() => {
    document.title = 'Compteur : ' + count;
  }, [count]); // Ne se relance que si `count` change !

  // 3. EFFET B : Sauvegarde automatique dans le localStorage
  useEffect(() => {
    localStorage.setItem('mon_compteur_valeur', count.toString());
  }, [count]);

  // Défi 2 : sauvegarde de l'historique (tableau -> chaîne JSON)
  useEffect(() => {
    localStorage.setItem('mon_compteur_historique', JSON.stringify(historique));
  }, [historique]);

  // Gestionnaire d'incrémentation
  const handleIncrement = () => {
    const nouveauCompte = count + step;
    // Défi 1 : on empêche l'opération si la borne maximale est dépassée
    if (nouveauCompte > MAX) {
      setMessage('Seuil maximal de 50 atteint !');
      return;
    }
    setCount(nouveauCompte);
    setMessage('Ajout de ' + step);
    setTotalClics(totalClics + 1);

    const action = '+' + step;
    setHistorique([...historique, action]);
  };
q
  // Gestionnaire de décrémentation
  const handleDecrement = () => {
    const nouveauCompte = count - step;
    // Défi 1 : on empêche l'opération si la borne minimale est dépassée
    if (nouveauCompte < MIN) {
      setMessage('Seuil minimal de -50 atteint !');
      return;
    }
    setCount(nouveauCompte);
    setMessage('Retrait de ' + step);
    setTotalClics(totalClics + 1);

    const action = '-' + step;
    setHistorique([...historique, action]);
  };

  // Gestionnaire de remise à zéro
  const handleReset = () => {
    setCount(0);
    setMessage('Remise à zéro');
    setTotalClics(totalClics + 1);
    setHistorique([]);
  };

  // Défi 3 : contrôle du compteur au clavier (flèches haut / bas)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowUp') handleIncrement();
      if (e.key === 'ArrowDown') handleDecrement();
    };
    window.addEventListener('keydown', handleKeyDown);

    // Nettoyage obligatoire : on détache l'écouteur
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  });

  // Couleur dynamique selon le signe du compteur
  const getStyleClass = () => {
    if (count > 0) return 'counter-display positive';
    if (count < 0) return 'counter-display negative';
    return 'counter-display zero';
  };

  return (
    <div className="counter-card">
      <div className={getStyleClass()}>{count}</div>

      <div className="btn-group">
        <button className="btn btn-dec" onClick={handleDecrement} disabled={count - step < MIN}>
          -{step}
        </button>

        <button className="btn btn-reset" onClick={handleReset}>
          Reset
        </button>

        <button className="btn btn-inc" onClick={handleIncrement} disabled={count + step > MAX}>
          +{step}
        </button>
      </div>

      <div className="step-control">
        <label htmlFor="step">Pas d'incrémentation : </label>

        <select
          id="step"
          value={step}
          onChange={(e) => setStep(parseInt(e.target.value, 10))}
        >
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="5">5</option>
          <option value="10">10</option>
        </select>
      </div>

      <div className="history-card">
        <p>
          <strong>Dernière action :</strong> {message}
        </p>

        <p>
          <strong>Total des clics :</strong> {totalClics}
        </p>

        {historique.length > 0 && (
          <p>
            <strong>Historique :</strong> {historique.join(', ')}
          </p>
        )}
      </div>
    </div>
  );
}
