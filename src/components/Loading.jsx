export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12 text-slate-300" role="status">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-600 border-t-yellow-400" />
      <p>Buscando Pokémon...</p>
    </div>
  )
}