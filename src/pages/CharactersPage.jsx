import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { getCharacters } from '../services/characters.js'

function CharactersPage() {
  const [characters, setCharacters] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadCharacters() {
      try {
        const data = await getCharacters()
        setCharacters(data.results)
      } catch (err) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }
    loadCharacters()
  }, [])

  if (isLoading) return <p role="status">Chargement des personnages…</p>
  if (error) return <p role="alert">Impossible de charger les personnages : {error}</p>
  if (characters.length === 0) return <p>Aucun personnage trouvé.</p>

  return (
    <main>
      <h1>Personnages</h1>
      <ul className="grille">
        {characters.map((character) => (
          <li key={character.id}>
            <Link to={`/characters/${character.id}`}>
              <img src={character.image} alt="" />
              {character.name}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default CharactersPage
