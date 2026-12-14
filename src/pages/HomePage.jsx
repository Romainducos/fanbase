import { Link } from 'react-router'


function HomePage() {
  return (
    <main className="accueil">
      <div className="portail" aria-hidden="true" />
      <h1>FanBase Rick et Morty</h1>
      <p>Explore les personnages de la série, d'une dimension à l'autre.</p>
      <Link to="/characters" className="bouton">
        Voir les personnages
      </Link>
    </main>
  )
}

export default HomePage