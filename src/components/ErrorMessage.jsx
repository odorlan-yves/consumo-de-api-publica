export default function ErrorMessage({ mensagem, onLimpar, naoEncontrado = false }) {
  return (
    <div className="mx-auto mt-8 max-w-md rounded-2xl border border-red-400/30 bg-red-950/40 p-6 text-center">
      <div className="mb-3 text-4xl" aria-hidden="true">{naoEncontrado ? '🔎' : '⚠️'}</div>
      <h2 className="text-xl font-bold text-white">
        {naoEncontrado ? 'Pokémon não encontrado' : 'Ops! Algo deu errado'}
      </h2>
      <p className="mt-2 text-sm leading-6 text-red-100">{mensagem}</p>
      <button
        onClick={onLimpar}
        className="mt-5 rounded-xl bg-yellow-400 px-5 py-2.5 font-bold text-slate-900 transition hover:bg-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-200"
      >
        Limpar busca
      </button>
    </div>
  )
}