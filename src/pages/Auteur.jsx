import { useState, useEffect } from "react";
import { useParams, useOutletContext } from "react-router";
import { API_URL } from "../constants.js";
import EtatRequete from "../components/EtatRequete.jsx";
import ListeArticles from "../components/ListeArticles.jsx";

export default function Auteur() {
  const { id } = useParams();
  const { favoris, basculerFavori } = useOutletContext();
  const [auteur, setAuteur] = useState(null);
  const [articles, setArticles] = useState([]);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const controleur = new AbortController();
    const options = { signal: controleur.signal };
    setAuteur(null);
    setArticles([]);
    setErreur(null);

    Promise.all([
      fetch(`${API_URL}/users/${id}`, options),
      fetch(`${API_URL}/posts?userId=${id}`, options),
    ])
      .then(([repAuteur, repArticles]) => {
        if (!repAuteur.ok) throw new Error(`Erreur ${repAuteur.status}`);
        if (!repArticles.ok) throw new Error(`Erreur ${repArticles.status}`);
        return Promise.all([repAuteur.json(), repArticles.json()]);
      })
      .then(([donneesAuteur, donneesArticles]) => {
        setAuteur(donneesAuteur);
        setArticles(donneesArticles);
      })
      .catch((erreur) => {
        if (erreur.name !== "AbortError") setErreur(erreur.message);
      });

    return () => controleur.abort();
  }, [id]);

  return (
    <div className="conteneur">
      <EtatRequete chargement={auteur === null} erreur={erreur}>
        {auteur && (
          <div className="fiche-auteur">
            <h1>{auteur.name}</h1>
            <p>@{auteur.username}</p>
            <p>{auteur.email}</p>
            <p>{auteur.phone}</p>
            <p>{auteur.company.name}</p>
          </div>
        )}
        <h2>Ses articles</h2>
        <ListeArticles
          articles={articles}
          favoris={favoris.map((f) => f.id)}
          onBasculerFavori={basculerFavori}
        />
      </EtatRequete>
    </div>
  );
}