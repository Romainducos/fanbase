import { Link } from 'react-router'

function NotFound() {
  return (
    <section className="accueil">
      <h1>Page introuvable</h1>
      <p>Cette adresse ne correspond à aucune page de la Fan Base.</p>
      <Link to="/" className="bouton">
        Retour à l'accueil
      </Link>
    </section>
  )
}

export default NotFound