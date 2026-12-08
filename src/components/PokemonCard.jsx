const cores = {
  fire: 'from-orange-500/25', water: 'from-blue-500/25', grass: 'from-green-500/25',
  electric: 'from-yellow-400/25', psychic: 'from-purple-500/25', ice: 'from-cyan-400/25',
  dragon: 'from-indigo-500/25', dark: 'from-slate-500/25', fairy: 'from-pink-400/25',
  fighting: 'from-red-600/25', poison: 'from-violet-500/25', ground: 'from-amber-600/25',
  rock: 'from-stone-500/25', bug: 'from-lime-500/25', ghost: 'from-purple-700/25',
  steel: 'from-slate-400/25', flying: 'from-sky-400/25', normal: 'from-gray-400/25',
}

export default function PokemonCard({ pokemon }) {
  const imagem = pokemon.sprites.other?.['official-artwork']?.front_default || pokemon.sprites.front_default
  const tipoPrincipal = pokemon.types[0]?.type.name || 'normal'
  const fundo = cores[tipoPrincipal] || 'from-slate-500/25'

  return (
    <article className={`mx-auto mt-8 w-full max-w-md overflow-hidden rounded-3xl border border-slate-700 bg-gradient-to-br ${fundo} to-slate-800 shadow-2xl`}>
      <div className="p-7 text-center">
        <p className="text-sm font-bold tracking-widest text-yellow-300">POKÉDEX #{String(pokemon.id).padStart(3, '0')}</p>
        {imagem ? (
          <img src={imagem} alt={pokemon.name} className="mx-auto my-3 h-48 w-48 object-contain drop-shadow-xl" />
        ) : (
          <div className="my-3 flex h-48 items-center justify-center text-7xl">⚪</div>
        )}
        <h2 className="text-3xl font-black capitalize text-white">{pokemon.name}</h2>
        <div className="mt-3 flex justify-center gap-2">
          {pokemon.types.map(({ type }) => (
            <span key={type.name} className="rounded-full bg-slate-900/60 px-4 py-1 text-sm font-semibold capitalize text-yellow-200">
              {type.name}
            </span>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 border-t border-white/10 bg-slate-950/30 p-5">
        <div className="rounded-xl bg-slate-900/50 p-3 text-center">
          <p className="text-xs uppercase tracking-wider text-slate-400">Altura</p>
          <p className="mt-1 text-xl font-bold text-white">{(pokemon.height / 10).toFixed(1)} m</p>
        </div>
        <div className="rounded-xl bg-slate-900/50 p-3 text-center">
          <p className="text-xs uppercase tracking-wider text-slate-400">Peso</p>
          <p className="mt-1 text-xl font-bold text-white">{(pokemon.weight / 10).toFixed(1)} kg</p>
        </div>
        {pokemon.stats.slice(0, 4).map(({ stat, base_stat }) => (
          <div key={stat.name} className="rounded-xl bg-slate-900/50 p-3 text-center">
            <p className="text-xs capitalize text-slate-400">{stat.name.replace('-', ' ')}</p>
            <p className="mt-1 text-lg font-bold text-white">{base_stat}</p>
          </div>
        ))}
      </div>
    </article>
  )
}