export default function SearchForm({ valor, onChange, onSubmit, desabilitado }) {
  return (
    <form onSubmit={onSubmit} className="mx-auto flex w-full max-w-xl flex-col gap-3 sm:flex-row">
      <label htmlFor="pokemon" className="sr-only">Nome ou número do Pokémon</label>
      <input
        id="pokemon"
        type="search"
        value={valor}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Digite um Pokémon (ex: pikachu)"
        className="min-w-0 flex-1 rounded-xl border border-slate-600 bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-400 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20"
      />
      <button
        type="submit"
        disabled={desabilitado}
        className="rounded-xl bg-yellow-400 px-6 py-3 font-extrabold text-slate-900 transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        Buscar
      </button>
    </form>
  )
}