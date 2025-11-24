import React, { useState } from 'react';

const Couleur = () => {
  const [couleur, setCouleur] = useState('red');

  const options = [
    { label: 'Rouge', value: 'red' },
    { label: 'Vert', value: 'green' },
    { label: 'Bleu', value: 'blue' },
    { label: 'Jaune', value: 'yellow' },
  ];

  const labelCouleurActuelle = options.find(o => o.value === couleur)?.label || '';

  return (
    <div style={{ textAlign: 'center' }}>
      <h2>Couleur</h2>
      <div>
        <label htmlFor="couleur-select" style={{ marginRight: 8 }}>Choisir une couleur :</label>
        <select
          id="couleur-select"
          value={couleur}
          onChange={e => setCouleur(e.target.value)}
        >
          {options.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      <div style={{ marginTop: 12 }}>
        <div
          aria-hidden
          style={{
            width: 120,
            height: 40,
            margin: '0.5rem auto',
            backgroundColor: couleur,
            border: '1px solid #ccc',
            borderRadius: 4,
          }}
        />
        <p style={{ margin: 0 }}>Couleur sélectionnée: <strong>{labelCouleurActuelle}</strong></p>
      </div>
    </div>
  );
};

export default Couleur;