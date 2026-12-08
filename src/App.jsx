import { useState } from 'react';
import { PLAYLISTS, TRACKS } from './data/resonanceData';
import Navbar from './components/Navbar';
import TrackCard from './components/TrackCard';
import MiniPlayerBar from './components/MiniPlayerBar';
import OverlayPlayer from './components/OverlayPlayer';

export default function App() {
  const [selectedPlaylist, setSelectedPlaylist] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedIds, setSavedIds] = useState([1, 3]);
  const [showOnlySaved, setShowOnlySaved] = useState(false);
  const [currentTrackId, setCurrentTrackId] = useState(TRACKS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);

  const currentTrack =
    TRACKS.find((track) => track.id === currentTrackId) || TRACKS[0];

  const filteredTracks = TRACKS.filter((track) => {
    const matchesPlaylist =
      selectedPlaylist === 'all' || track.playlist === selectedPlaylist;
    const matchesSaved = !showOnlySaved || savedIds.includes(track.id);
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      track.title.toLowerCase().includes(q) ||
      track.artist.toLowerCase().includes(q) ||
      track.playlist.toLowerCase().includes(q);
    return matchesPlaylist && matchesSaved && matchesSearch;
  });

  function handleSelectTrack(track) {
    if (track.id === currentTrackId) {
      setIsPlaying((prev) => !prev);
    } else {
      setCurrentTrackId(track.id);
      setIsPlaying(true);
    }
    setIsOverlayOpen(true);
  }

  function handleToggleSave(id) {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handlePrevTrack() {
    const idx = TRACKS.findIndex((t) => t.id === currentTrack.id);
    const prevIdx = (idx - 1 + TRACKS.length) % TRACKS.length;
    setCurrentTrackId(TRACKS[prevIdx].id);
    setIsPlaying(true);
  }

  function handleNextTrack() {
    const idx = TRACKS.findIndex((t) => t.id === currentTrack.id);
    const nextIdx = (idx + 1) % TRACKS.length;
    setCurrentTrackId(TRACKS[nextIdx].id);
    setIsPlaying(true);
  }

  return (
    <div className="min-h-screen bg-[#0b0b0d] text-white">
      <div className="mx-auto min-h-screen max-w-md border-x border-zinc-900 bg-[#141416] pb-24">
        <Navbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          savedCount={savedIds.length}
          showOnlySaved={showOnlySaved}
          onToggleSavedFilter={() => setShowOnlySaved((prev) => !prev)}
        />

        <main className="px-4 pt-4">
          <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
            {PLAYLISTS.map((pl) => {
              const active = selectedPlaylist === pl.id;
              return (
                <button
                  key={pl.id}
                  type="button"
                  onClick={() => setSelectedPlaylist(pl.id)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#FF5500] text-white'
                      : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white'
                  }`}
                >
                  {pl.name}
                </button>
              );
            })}
          </div>

          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
              {showOnlySaved
                ? 'Saved Rotation'
                : selectedPlaylist === 'all'
                ? 'All Resonance Tracks'
                : `${selectedPlaylist} Playlist`}
            </h2>
            <span className="text-xs text-zinc-500">
              {filteredTracks.length} {filteredTracks.length === 1 ? 'track' : 'tracks'}
            </span>
          </div>

          {filteredTracks.length === 0 ? (
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 text-center text-sm text-zinc-400">
              No tracks match your current filter or search.
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredTracks.map((track) => (
                <TrackCard
                  key={track.id}
                  track={track}
                  isActive={track.id === currentTrack.id}
                  isPlaying={isPlaying}
                  isSaved={savedIds.includes(track.id)}
                  onSelectTrack={handleSelectTrack}
                  onToggleSave={handleToggleSave}
                />
              ))}
            </div>
          )}
        </main>

        <MiniPlayerBar
          currentTrack={currentTrack}
          isPlaying={isPlaying}
          onTogglePlay={() => setIsPlaying((prev) => !prev)}
          onOpenOverlay={() => setIsOverlayOpen(true)}
        />

        <OverlayPlayer
          track={currentTrack}
          isOpen={isOverlayOpen}
          isPlaying={isPlaying}
          isSaved={savedIds.includes(currentTrack.id)}
          onClose={() => setIsOverlayOpen(false)}
          onTogglePlay={() => setIsPlaying((prev) => !prev)}
          onPrev={handlePrevTrack}
          onNext={handleNextTrack}
          onToggleSave={handleToggleSave}
        />
      </div>
    </div>
  );
}