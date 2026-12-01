const API_BASE = (import.meta.env.VITE_API_URL ?? '/api').replace(/\/+$/, '')

async function request(path, options) {
  const response = await fetch(`${API_BASE}${path}`, options)

  if (!response.ok) {
    const body = await response.text()
    let message = body || `Falha na requisição (${response.status})`

    if (body) {
      try {
        const error = JSON.parse(body)
        if (typeof error.message === 'string' && error.message) {
          message = error.message
        }
      } catch (error) {
        if (!(error instanceof SyntaxError)) throw error
      }
    }

    throw new Error(message)
  }

  if (response.status === 204) return undefined
  return response.json()
}

const jsonRequest = (method, pokemon) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(pokemon),
})

export const listPokemons = () => request('/pokemons')

export const getPokemon = (id) =>
  request(`/pokemons/${encodeURIComponent(String(id))}`)

export const createPokemon = (pokemon) =>
  request('/pokemons', jsonRequest('POST', pokemon))

export const updatePokemon = (id, pokemon) =>
  request(
    `/pokemons/${encodeURIComponent(String(id))}`,
    jsonRequest('PUT', pokemon),
  )

export const deletePokemon = (id) =>
  request(`/pokemons/${encodeURIComponent(String(id))}`, { method: 'DELETE' })
