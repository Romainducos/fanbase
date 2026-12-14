import { Link } from 'react-router'


function HomePage() {
  return (

      <section className="accueil">
        <p>
          Fan Page de la serie Rick et Morty
        </p>
        <Link to="/characters" className="bouton">
          Voir les Personnages
        </Link>
      </section>

  )
}

export default HomePage