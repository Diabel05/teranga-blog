import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router";

export default function LayoutPrincipal() {
  const [favoris, setFavoris] = useState([]); // articles complets

  function basculerFavori(article) {
    setFavoris((actuels) =>
      actuels.some((f) => f.id === article.id)
        ? actuels.filter((f) => f.id !== article.id)
        : [...actuels, article]
    );
  }

  return (
    <>
      <header className="barre-nav">
        <Link to="/" className="logo-lien">
          <img className="logo" src={`${import.meta.env.BASE_URL}logo-teranga-blog.png`} alt="Teranga Blog, retour à l'accueil" />
        </Link>
        <nav className="liens-nav">
          <NavLink to="/" end>Accueil</NavLink>
          <NavLink to="/articles">Articles</NavLink>
          <NavLink to="/auteurs">Auteurs</NavLink>
          <NavLink to="/favoris">
            Favoris
            <span className="compteur-favoris">{favoris.length}</span>
          </NavLink>
        </nav>
      </header>
      <main>
        <Outlet context={{ favoris, basculerFavori }} />
      </main>
    </>
  );
}