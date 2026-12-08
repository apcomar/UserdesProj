export default function OverlayPlayer({
  track,
  isOpen,
  isPlaying,
  isSaved,
  onClose,
  onTogglePlay,
  onPrev,
  onNext,
  onToggleSave,
}) {
  if (!isOpen || !track) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md">
      <div className="w-full max-w-md rounded-3xl border border-zinc-800 bg-[#141416] p-5 text-white shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <span className="rounded-full bg-zinc-900 px-3 py-1 text-xs font-medium text-[#FF5500]">
            {track.playlist}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs font-semibold text-zinc-300 hover:text-white"
          >
            Close ✕
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
          <img
            src={track.cover}
            alt={track.title}
            className="aspect-square w-full object-cover"
          />
        </div>

        <div className="mt-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="truncate text-xl font-bold">{track.title}</h2>
            <p className="truncate text-sm text-zinc-400">{track.artist}</p>
          </div>

          <button
            type="button"
            onClick={() => onToggleSave(track.id)}
            className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
              isSaved
                ? 'bg-[#FF5500] text-white'
                : 'bg-zinc-900 text-zinc-300 border border-zinc-700'
            }`}
          >
            {isSaved ? '♥ Saved' : '♡ Save'}
          </button>
        </div>

        <div className="mt-5">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
            <div
              className={`h-full bg-[#FF5500] transition-all duration-300 ${
                isPlaying ? 'w-2/3' : 'w-1/3'
              }`}
            />
          </div>
          <div className="mt-1.5 flex justify-between text-[11px] text-zinc-500">
            <span>{isPlaying ? 'Playing' : 'Paused'}</span>
            <span>{track.duration}</span>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={onPrev}
            className="rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs font-semibold hover:border-zinc-500"
          >
            ⏮ Prev
          </button>
          <button
            type="button"
            onClick={onTogglePlay}
            className="rounded-2xl bg-[#FF5500] px-6 py-2.5 text-sm font-bold text-white hover:opacity-90"
          >
            {isPlaying ? '❚❚ Pause' : '▶ Play'}
          </button>
          <button
            type="button"
            onClick={onNext}
            className="rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs font-semibold hover:border-zinc-500"
          >
            Next ⏭
          </button>
        </div>
      </div>
    </div>
  );
}