export default function MiniPlayerBar({
  currentTrack,
  isPlaying,
  onTogglePlay,
  onOpenOverlay,
}) {
  if (!currentTrack) return null;

  return (
    <div className="fixed bottom-3 left-1/2 z-30 w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 rounded-2xl border border-zinc-700 bg-[#1c1c21]/95 p-2.5 shadow-2xl backdrop-blur">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onOpenOverlay}
          className="flex min-w-0 flex-1 items-center gap-3 text-left"
        >
          <img
            src={currentTrack.cover}
            alt={currentTrack.title}
            className="h-11 w-11 shrink-0 rounded-lg object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">
              {currentTrack.title}
            </p>
            <p className="truncate text-xs text-zinc-400">
              {currentTrack.artist} • {currentTrack.playlist}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={onTogglePlay}
          className="h-9 w-9 shrink-0 rounded-full bg-[#FF5500] text-xs font-bold text-white hover:opacity-90"
        >
          {isPlaying ? '❚❚' : '▶'}
        </button>
      </div>
    </div>
  );
}