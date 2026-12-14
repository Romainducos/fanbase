const API_URL = 'https://rickandmortyapi.com/api'

export async function getCharacters(page = 1) {
  const response = await fetch(`${API_URL}/character?page=${page}`)
  if (!response.ok) throw new Error(`Le serveur a répondu ${response.status}`)
  return response.json()
}

export async function getCharacter(id) {
  const notFound = `Aucun personnage n'a l'identifiant « ${id} ».`
  // Pour un id qui n'est pas un nombre, l'API répond 500 au lieu de 404
  if (!/^\d+$/.test(id)) throw new Error(notFound)

  const response = await fetch(`${API_URL}/character/${id}`)
  if (response.status === 404) throw new Error(notFound)
  if (!response.ok) throw new Error(`Le serveur a répondu ${response.status}`)
  return response.json()
}
