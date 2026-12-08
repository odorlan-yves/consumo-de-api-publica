import { useEffect, useState } from 'react'
import { buscarPokemon } from './services/pokemonApi'
import SearchForm from './components/SearchForm'
import PokemonCard from './components/PokemonCard'
import Loading from './components/Loading'
import ErrorMessage from './components/ErrorMessage'

export default function App() {
  const [termo, setTermo] = useState('')
  const [pokemon, setPokemon] = useState(null)
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState(null)
  const [naoEncontrado, setNaoEncontrado] = useState(false)

  // Carregamento inicial: demonstra a chamada assíncrona dentro do useEffect.
  useEffect(() => {
    let ativo = true

    async function carregarInicial() {
      try {
        const dados = await buscarPokemon('pikachu')
        if (ativo) setPokemon(dados)
      } catch (error) {
        if (ativo) {
          setErro(error.message || 'Falha ao carregar os dados iniciais.')
          setNaoEncontrado(error.status === 404)
        }
      } finally {
        if (ativo) setLoading(false)
      }
    }

    carregarInicial()
    return () => { ativo = false }
  }, [])

  // A busca iniciada pelo usuário acontece no evento de submit, não no useEffect.
  async function handleBuscar(event) {
    event.preventDefault()
    if (!termo.trim()) {
      setPokemon(null)
      setErro('Digite o nome ou número de um Pokémon para pesquisar.')
      setNaoEncontrado(false)
      return
    }

    setLoading(true)
    setErro(null)
    setPokemon(null)
    setNaoEncontrado(false)

    try {
      const dados = await buscarPokemon(termo)
      setPokemon(dados)
    } catch (error) {
      setErro(error.message || 'Falha na conexão com a API.')
      setNaoEncontrado(error.status === 404)
    } finally {
      setLoading(false)
    }
  }

  function handleLimpar() {
    setTermo('')
    setPokemon(null)
    setErro(null)
    setNaoEncontrado(false)
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-gray-950 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <header className="mb-10 text-center">
          <div className="mb-3 text-5xl" aria-hidden="true">⚡</div>
          <p className="text-sm font-bold tracking-[0.3em] text-yellow-400">POKÉAPI • REACT</p>
          <h1 className="mt-2 text-4xl font-black text-white sm:text-5xl">PokéBusca</h1>
          <p className="mx-auto mt-3 max-w-lg text-slate-300">
            Encontre informações, tipos e atributos dos seus Pokémon favoritos.
          </p>
        </header>

        <SearchForm
          valor={termo}
          onChange={setTermo}
          onSubmit={handleBuscar}
          desabilitado={loading}
        />

        <section aria-live="polite" className="mt-8">
          {loading && <Loading />}
          {!loading && erro && (
            <ErrorMessage mensagem={erro} onLimpar={handleLimpar} naoEncontrado={naoEncontrado} />
          )}
          {!loading && !erro && pokemon && <PokemonCard pokemon={pokemon} />}
          {!loading && !erro && !pokemon && (
            <p className="py-10 text-center text-slate-400">Pesquise um Pokémon para ver seus dados.</p>
          )}
        </section>

        <footer className="mt-12 text-center text-xs text-slate-500">
          Dados fornecidos pela <a className="text-yellow-400 hover:underline" href="https://pokeapi.co/" target="_blank" rel="noreferrer">PokéAPI</a>.
        </footer>
      </div>
    </main>
  )
}