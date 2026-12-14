import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { getCharacters } from '../services/characters.js'

function CharactersPage() {
  // La page est dans l'URL (?page=2) : on la retrouve avec Précédent ou F5
  const [searchParams, setSearchParams] = useSearchParams()
  const page = Number(searchParams.get('page')) || 1

  const [characters, setCharacters] = useState([])
  const [info, setInfo] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Passe à true si la page change avant la fin de la requête
    let ignore = false

    async function loadCharacters() {
      setIsLoading(true)
      setError(null)
      try {
        const data = await getCharacters(page)
        if (ignore) return
        setCharacters(data.results)
        setInfo(data.info)
      } catch (err) {
        if (!ignore) setError(err.message)
      } finally {
        if (!ignore) setIsLoading(false)
      }
    }
    loadCharacters()

    return () => {
      ignore = true
    }
  }, [page])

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
      <nav className="pagination" aria-label="Pagination">
        <button
          type="button"
          disabled={!info.prev}
          onClick={() => setSearchParams({ page: page - 1 })}
        >
          Précédent
        </button>
        <span>
          Page {page} / {info.pages}
        </span>
        <button
          type="button"
          disabled={!info.next}
          onClick={() => setSearchParams({ page: page + 1 })}
        >
          Suivant
        </button>
      </nav>
    </main>
  )
}

export default CharactersPage
