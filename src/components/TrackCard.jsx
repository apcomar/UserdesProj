export default function TrackCard({
  track,
  isActive,
  isPlaying,
  isSaved,
  onSelectTrack,
  onToggleSave,
}) {
  const { id, title, artist, playlist, duration, cover } = track;

  return (
    <div
      key={id}
      className={`group flex items-center gap-3 rounded-2xl border p-2.5 transition ${
        isActive
          ? 'border-[#FF5500] bg-zinc-900/90'
          : 'border-zinc-800/90 bg-[#18181b] hover:border-zinc-700'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelectTrack(track)}
        className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-zinc-900"
      >
        <img
          src={cover}
          alt={title}
          className="h-full w-full object-cover"
        />
        <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-xs font-bold text-white">
          {isActive && isPlaying ? '❚❚' : '▶'}
        </span>
      </button>

      <button
        type="button"
        onClick={() => onSelectTrack(track)}
        className="min-w-0 flex-1 text-left"
      >
        <p className="truncate text-sm font-semibold text-white">{title}</p>
        <p className="truncate text-xs text-zinc-400">{artist}</p>
        <div className="mt-1 flex items-center gap-2 text-[11px] text-zinc-500">
          <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-zinc-300">
            {playlist}
          </span>
          <span>{duration}</span>
        </div>
      </button>

      <button
        type="button"
        onClick={() => onToggleSave(id)}
        aria-label={`Save ${title}`}
        className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
          isSaved
            ? 'bg-[#FF5500]/20 text-[#FF5500] border border-[#FF5500]/50'
            : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white'
        }`}
      >
        {isSaved ? '♥' : '♡'}
      </button>
    </div>
  );
}