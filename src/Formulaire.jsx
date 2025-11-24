import React, { useState } from 'react';

const Formulaire = () => {
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [submit, setSubmit] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmit(true);
  };

  return (
    <div style={{textAlign: 'center' }}>
      <h2>Formulaire</h2>

      <form onSubmit={handleSubmit} style={{ display: 'inline-block', textAlign: 'left' }}>
        <div style={{ marginBottom: 8 }}>
          <label htmlFor="prenom" style={{ display: 'block', marginBottom: 4 }}>Prénom</label>
          <input
            id="prenom"
            type="text"
            value={prenom}
            onChange={e => setPrenom(e.target.value)}
            required
            style={{ width: 240 }}
            placeholder='Entrez votre Nom'
          />
        </div>

        <div style={{ marginBottom: 8 }}>
          <label htmlFor="email" style={{ display: 'block', marginBottom: 4 }}>Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={{ width: 240 }}
            placeholder='Entrez votre Email'
          />
        </div>

        <div style={{ textAlign: 'center', marginTop: 8 }}>
          <button type="submit">Envoyer</button>
        </div>
      </form>

      {submit && (
        <p style={{ marginTop: 12 }}>
          Merci {prenom}, votre email {email} a bien été enregistré.
        </p>
      )}
    </div>
  );
};

export default Formulaire;
