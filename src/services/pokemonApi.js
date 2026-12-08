const API_URL = 'https://pokeapi.co/api/v2/pokemon'

export async function buscarPokemon(nome) {
  const termo = nome.trim().toLowerCase()

  if (!termo) {
    throw new Error('Digite o nome ou número de um Pokémon.')
  }

  const resposta = await fetch(`${API_URL}/${encodeURIComponent(termo)}`)

  if (resposta.status === 404) {
    const erro = new Error('Pokémon não encontrado.')
    erro.status = 404
    throw erro
  }

  if (!resposta.ok) {
    throw new Error('Não foi possível consultar a PokéAPI. Tente novamente.')
  }

  return resposta.json()
}