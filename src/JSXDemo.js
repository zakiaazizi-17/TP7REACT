import { useState } from 'react';

const FormulaireAccueil = () => {
  const [nom, setNom] = useState('');

  const messageBienvenue = (
    <h1 style={{ color: 'teal', fontSize: '1.8rem' }}>
       Bienvenue dans l'application 
    </h1>
  );

  const handleChangement = (e) => {
    setNom(e.target.value);
  };

  return (
    <div className="conteneur-formulaire">
      {messageBienvenue}
      <div className="groupe-saisie">
        <label htmlFor="nomUtilisateur" className="etiquette">
          Votre prénom :
        </label>
        <input
          type="text"
          id="nomUtilisateur"
          value={nom}
          onChange={handleChangement}
          placeholder="ex: Marie"
          className="champ-texte"
        />
      </div>
      {nom && (
        <p className="message-saluation">Bonjour, {nom} !</p>
      )}
    </div>
  );
};

export default FormulaireAccueil;