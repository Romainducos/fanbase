const API_URL = 'https://rickandmortyapi.com/api'

export async function getCharacters({ page = 1, name = '', status = '' } = {}) {
  // URLSearchParams encode les espaces et les caractères spéciaux
  const params = new URLSearchParams({ page })
  if (name) params.set('name', name)
  if (status) params.set('status', status)

  const response = await fetch(`${API_URL}/character?${params}`)
  // L'API répond 404 quand aucun personnage ne correspond : ce n'est pas une panne
  if (response.status === 404) return { info: null, results: [] }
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
