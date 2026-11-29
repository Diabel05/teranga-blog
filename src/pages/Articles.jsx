import { useState, useEffect } from "react";
import { useOutletContext } from "react-router";
import { API_URL } from "../constants.js";
import EtatRequete from "../components/EtatRequete.jsx";
import BarreRecherche from "../components/BarreRecherche.jsx";
import ListeArticles from "../components/ListeArticles.jsx";

export default function Articles() {
  const [articles, setArticles] = useState(null);
  const [erreur, setErreur] = useState(null);
  const [recherche, setRecherche] = useState("");
  const { favoris, basculerFavori } = useOutletContext();

  useEffect(() => {
    const controleur = new AbortController();
    setArticles(null);
    setErreur(null);

    fetch(`${API_URL}/posts?_limit=12`, { signal: controleur.signal })
      .then((reponse) => {
        if (!reponse.ok) throw new Error(`Erreur ${reponse.status}`);
        return reponse.json();
      })
      .then((donnees) => setArticles(donnees))
      .catch((erreur) => {
        if (erreur.name !== "AbortError") setErreur(erreur.message);
      });

    return () => controleur.abort();
  }, []);

  const articlesFiltres = (articles ?? []).filter((a) =>
    a.title.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div className="conteneur">
      <h1>Articles</h1>
      <BarreRecherche valeur={recherche} onChangement={setRecherche} />
      <EtatRequete chargement={articles === null} erreur={erreur}>
        <ListeArticles
          articles={articlesFiltres}
          favoris={favoris.map((f) => f.id)}
          onBasculerFavori={basculerFavori}
        />
      </EtatRequete>
    </div>
  );
} 