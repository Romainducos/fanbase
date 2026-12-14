import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { getCharacters } from '../services/characters.js'

function CharactersPage() {
  // Page, recherche et filtre sont dans l'URL (?page=2&name=rick&status=alive) :
  // on les retrouve avec Précédent ou F5
  const [searchParams, setSearchParams] = useSearchParams()
  const page = Number(searchParams.get('page')) || 1
  const name = searchParams.get('name') ?? ''
  const status = searchParams.get('status') ?? ''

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
        const data = await getCharacters({ page, name: name.trim(), status })
        if (ignore) return
        setCharacters(data.results)
        setInfo(data.info)
      } catch (err) {
        if (!ignore) setError(err.message)
      } finally {
        if (!ignore) setIsLoading(false)
      }
    }

    // On attend 300 ms sans nouvelle frappe pour ne pas envoyer une requête par lettre
    const timer = setTimeout(loadCharacters, 300)

    return () => {
      ignore = true
      clearTimeout(timer)
    }
  }, [page, name, status])

  // Change la recherche ou le filtre : on repart à la page 1
  function updateFilter(key, value) {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(key, value)
    else next.delete(key)
    next.delete('page')
    // replace : pas une entrée d'historique par lettre tapée
    setSearchParams(next, { replace: true })
  }

  function goToPage(newPage) {
    const next = new URLSearchParams(searchParams)
    next.set('page', newPage)
    setSearchParams(next)
  }

  // Seuls les résultats changent selon l'état : le formulaire reste affiché,
  // sinon le champ perdrait le focus à chaque chargement
  let content
  if (isLoading) {
    content = <p role="status">Ouverture du portail…</p>
  } else if (error) {
    content = <p role="alert">Impossible de charger les personnages : {error}</p>
  } else if (characters.length === 0) {
    content = <p className="vide">Aucun personnage trouvé dans cette dimension.</p>
  } else {
    content = (
      <>
        <ul className="grille">
          {characters.map((character) => (
            <li key={character.id}>
              <Link to={`/characters/${character.id}`}>
                <img src={character.image} alt="" />
                <span>{character.name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <nav className="pagination" aria-label="Pagination">
          <button type="button" disabled={!info.prev} onClick={() => goToPage(page - 1)}>
            Précédent
          </button>
          <span>
            Page {page} / {info.pages}
          </span>
          <button type="button" disabled={!info.next} onClick={() => goToPage(page + 1)}>
            Suivant
          </button>
        </nav>
      </>
    )
  }

  return (
    <main>
      <h1>Personnages</h1>

      <form className="filtres" role="search" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor="name">Nom</label>
          <input
            id="name"
            type="search"
            placeholder="Rick, Morty, Summer…"
            value={name}
            onChange={(e) => updateFilter('name', e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="status">Statut</label>
          <select
            id="status"
            value={status}
            onChange={(e) => updateFilter('status', e.target.value)}
          >
            <option value="">Tous</option>
            <option value="alive">Vivant</option>
            <option value="dead">Mort</option>
            <option value="unknown">Inconnu</option>
          </select>
        </div>
      </form>

      {content}
    </main>
  )
}

export default CharactersPage
