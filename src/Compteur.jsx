import React, { useState } from 'react';

const Compteur = () => {
  const [count, setCount] = useState(0);

  const ajouter = () => setCount(valeur => valeur + 1);
  const enlever = () => setCount(valeur => valeur - 1);
  const reinitialiser = () => setCount(0);

  return (
    <div style={{textAlign: 'center'}}>
      <h2>Compteur</h2>
      <p style={{fontSize: '2rem', margin: '0.5rem 0'}}>{count}</p>
      <div style={{display: 'flex', gap: '0.5rem', justifyContent: 'center'}}>
        <button onClick={ajouter}>Ajouter +1</button>
        <button onClick={enlever}>Enlever -1</button>
        <button onClick={reinitialiser}>Réinitialiser</button>
      </div>
    </div>
  );
};
export default Compteur;
