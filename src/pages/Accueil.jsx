import { useState, useEffect } from "react";
import { useOutletContext } from "react-router";
import { API_URL } from "../constants.js";
import EtatRequete from "../components/EtatRequete.jsx";
import ListeArticles from "../components/ListeArticles.jsx";

export default function Accueil() {
  const { favoris, basculerFavori } = useOutletContext();
  const [articles, setArticles] = useState(null);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const controleur = new AbortController();
    setArticles(null);
    setErreur(null);

    fetch(`${API_URL}/posts?_limit=3`, { signal: controleur.signal })
      .then((reponse) => {
        if (!reponse.ok) throw new Error(`Erreur ${reponse.status}`);
        return reponse.json();
      })
      .then((donnees) => setArticles(donnees))
      .catch((e) => {
        if (e.name !== "AbortError") setErreur(e.message);
      });

    return () => controleur.abort();
  }, []);

  return (
    <div className="conteneur">
      <h1>Teranga Blog</h1>
      <p className="discret">
        Les articles, les auteurs et les idées de la Teranga Academy.
      </p>
      <h2>Derniers articles</h2>
      <EtatRequete chargement={articles === null} erreur={erreur}>
        <ListeArticles
          articles={articles ?? []}
          favoris={favoris.map((f) => f.id)}
          onBasculerFavori={basculerFavori}
        />
      </EtatRequete>
    </div>
  );
}