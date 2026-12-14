import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { getCharacter } from '../services/characters.js'

function CharacterDetail() {
  // :id dans la route "/characters/:id"
  const { id } = useParams()

  const [character, setCharacter] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    async function loadCharacter() {
      setIsLoading(true)
      setError(null)
      try {
        const data = await getCharacter(id)
        if (!ignore) setCharacter(data)
      } catch (err) {
        if (!ignore) setError(err.message)
      } finally {
        if (!ignore) setIsLoading(false)
      }
    }
    loadCharacter()

    return () => {
      ignore = true
    }
  }, [id])

  let content
  if (isLoading) {
    content = <p role="status">Chargement du personnage…</p>
  } else if (error) {
    content = <p role="alert">{error}</p>
  } else {
    content = (
      <article className="fiche">
        <img src={character.image} alt="" />
        <div>
          <h1>{character.name}</h1>
          <dl>
            <dt>Statut</dt>
            <dd>{character.status}</dd>
            <dt>Espèce</dt>
            <dd>{character.species}</dd>
            <dt>Genre</dt>
            <dd>{character.gender}</dd>
            <dt>Origine</dt>
            <dd>{character.origin.name}</dd>
            <dt>Dernier lieu connu</dt>
            <dd>{character.location.name}</dd>
            <dt>Nombre d'épisodes</dt>
            <dd>{character.episode.length}</dd>
          </dl>
        </div>
      </article>
    )
  }

  return (
    <main>
      <p>
        <Link to="/characters">← Tous les personnages</Link>
      </p>
      {content}
    </main>
  )
}

export default CharacterDetail
