import { useState, useEffect } from "react";
import { API_URL } from "../constants.js";
import EtatRequete from "../components/EtatRequete.jsx";
import CommentaireForm from "../components/CommentaireForm.jsx";
import ListeCommentaires from "../components/ListeCommentaires.jsx";
import { useParams } from "react-router";


export default function Article() {
  const {id} = useParams();
  const [article, setArticle] = useState(null);
  const [commentaires, setCommentaires] = useState([]);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const controleur = new AbortController();
    const options = { signal: controleur.signal };
    setArticle(null);
    setCommentaires([]);
    setErreur(null);

    Promise.all([
      fetch(`${API_URL}/posts/${id}`, options),
      fetch(`${API_URL}/posts/${id}/comments`, options),
    ])
      .then(([repArticle, repCommentaires]) => {
        if (!repArticle.ok) throw new Error(`Erreur ${repArticle.status}`);
        if (!repCommentaires.ok) throw new Error(`Erreur ${repCommentaires.status}`);
        return Promise.all([repArticle.json(), repCommentaires.json()]);
      })
      .then(([donneesArticle, donneesCommentaires]) => {
        setArticle(donneesArticle);
        setCommentaires(donneesCommentaires);
      })
      .catch((erreur) => {
        if (erreur.name !== "AbortError") setErreur(erreur.message);
      });

    return () => controleur.abort();
  }, [id]);

  function ajouterCommentaire(nouveau) {
    setCommentaires((precedents) => [...precedents, nouveau]);
  }

  return (
    <div className="conteneur">
      <EtatRequete chargement={article === null} erreur={erreur}>
        {article && (
          <div className="fiche-article">
            <h1>{article.title}</h1>
            <p>{article.body}</p>
          </div>
        )}
        <h2>Commentaires</h2>
        <CommentaireForm onAjouter={ajouterCommentaire} />
        <ListeCommentaires commentaires={commentaires} />
      </EtatRequete>
    </div>
  );
}