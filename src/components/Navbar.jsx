export default function Navbar({
  searchQuery,
  onSearchChange,
  savedCount,
  showOnlySaved,
  onToggleSavedFilter,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-800 bg-[#141416]/95 backdrop-blur px-4 py-3">
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2.5">
          <span className="h-3 w-3 rounded-full bg-[#FF5500]" />
          <h1 className="text-lg font-bold tracking-tight text-white">
            RESONANCE
          </h1>
        </div>

        <button
          type="button"
          onClick={onToggleSavedFilter}
          className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
            showOnlySaved
              ? 'bg-[#FF5500] text-white'
              : 'bg-zinc-900 text-zinc-300 border border-zinc-700 hover:border-[#FF5500]'
          }`}
        >
          Saved ({savedCount})
        </button>
      </div>

      <input
        type="text"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search track or artist..."
        className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-sm text-white placeholder-zinc-500 focus:border-[#FF5500] focus:outline-none"
      />
    </header>
  );
}