const API_URL = 'https://rickandmortyapi.com/api'

export async function getCharacters() {
  const response = await fetch(`${API_URL}/character`)
  if (!response.ok) throw new Error(`Le serveur a répondu ${response.status}`)
  return response.json()
}
