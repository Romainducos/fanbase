import { Link } from 'react-router'

function NotFound() {
  return (
    <main className="accueil">
      <div className="portail" aria-hidden="true" />
      <h1>Page introuvable</h1>
      <p>Cette adresse ne correspond à aucune page de la Fan Base.</p>
      <Link to="/" className="bouton">
        Retour à l'accueil
      </Link>
    </main>
  )
}

export default NotFound