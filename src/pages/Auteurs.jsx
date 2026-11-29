// TODO(P404) : Étape 4 puis 5.
// Liste des auteurs chargés depuis l'API.

import { useEffect, useState } from 'react';
import { API_URL } from '../constants.js';
import EtatRequete from '../components/EtatRequete.jsx';
import { Link } from "react-router";
export default function Auteurs() {
  const [auteurs, setAuteurs] = useState(null);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const controleur = new AbortController();
    setAuteurs(null);
    setErreur(null);

    fetch(`${API_URL}/users`, { signal: controleur.signal })
      .then((reponse) => {
        if (!reponse.ok) throw new Error(`Erreur ${reponse.status}`);
        return reponse.json();
      })
      .then((donnees) => setAuteurs(donnees))
      .catch((erreur) => {
        if (erreur.name !== "AbortError") setErreur(erreur.message);
      });

    return () => controleur.abort();
  }, []);

  return (
    <div className="conteneur">
      <h1>Auteurs</h1>
      <EtatRequete chargement={auteurs === null} erreur={erreur}>
        <div className="grille-auteurs">
        {(auteurs ?? []).map((a) => (
          <div key={a.id} className="fiche-auteur">
            <h2>
  <Link to={`/auteurs/${a.id}`}>{a.name}</Link>
</h2>
            <p className="discret">@{a.username}</p>
            <p >{a.email}</p>
            <p className="discret">{a.company.name}</p>
          </div>
        ))}
        </div>
      </EtatRequete>
    </div>
  );
}
