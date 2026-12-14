const API_URL = 'https://rickandmortyapi.com/api'

export async function getCharacters(page = 1) {
  const response = await fetch(`${API_URL}/character?page=${page}`)
  if (!response.ok) throw new Error(`Le serveur a répondu ${response.status}`)
  return response.json()
}
