import { useState, type FormEvent } from 'react';
import { Bookmark, FolderPlus, Play } from 'lucide-react';
import type { MediaItem } from '../types/media';
import type { Playlist } from '../types/workspace';
import { EmptyState } from '../components/ui/EmptyState';
import { formatDuration } from '../utils/formatters';

interface PlaylistsPageProps {
  catalog: MediaItem[];
  playlists: Playlist[];
  savedIds: string[];
  onCreatePlaylist: (name: string, description: string) => void;
  onOpenMedia: (item: MediaItem) => void;
}

export default function PlaylistsPage({
  catalog,
  playlists,
  savedIds,
  onCreatePlaylist,
  onOpenMedia,
}: PlaylistsPageProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return;
    onCreatePlaylist(name, description);
    setName('');
    setDescription('');
  };

  const savedFilms = catalog.filter((item) => savedIds.includes(item.id));

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-6 pb-24 md:pb-12 space-y-8">
      <section className="rounded-2xl bg-[#131317] kino-hairline p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-[#F4F4F6]">Personal Collections</h1>
            <p className="text-sm text-[#8A8A94] mt-1">
              Organize films into themed sequences stored locally on your device.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-wrap gap-2">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Collection title"
              aria-label="Collection title"
              className="h-9 px-3 rounded-lg bg-[#0A0A0C] kino-hairline text-xs text-[#F4F4F6] placeholder-[#5B5B66] focus:outline-none focus:border-[#E5A93C]"
            />
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description"
              aria-label="Collection description"
              className="h-9 px-3 rounded-lg bg-[#0A0A0C] kino-hairline text-xs text-[#F4F4F6] placeholder-[#5B5B66] focus:outline-none focus:border-[#E5A93C]"
            />
            <button
              type="submit"
              className="h-9 px-4 rounded-lg bg-white text-[#0A0A0C] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <FolderPlus className="w-3.5 h-3.5" />
              New Collection
            </button>
          </form>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[#8A8A94]">
          Collections ({playlists.length})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {playlists.map((pl) => {
            const items = catalog.filter((m) => pl.mediaIds.includes(m.id));
            return (
              <div key={pl.id} className="rounded-2xl bg-[#131317] kino-hairline p-5 space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold text-[#F4F4F6]">{pl.name}</h3>
                    <p className="text-xs text-[#8A8A94] mt-0.5">{pl.description}</p>
                  </div>
                  <span className="font-mono-meta text-xs text-[#E5A93C]">
                    {items.length} films
                  </span>
                </div>

                {items.length === 0 ? (
                  <p className="text-xs text-[#5B5B66]">No films added to this collection yet.</p>
                ) : (
                  <div className="space-y-2">
                    {items.map((film) => (
                      <button
                        key={film.id}
                        type="button"
                        onClick={() => onOpenMedia(film)}
                        className="w-full p-2 rounded-xl bg-[#0A0A0C] kino-hairline hover:border-[#32323B] flex items-center justify-between gap-3 text-left cursor-pointer"
                      >
                        <span className="text-xs font-medium text-[#F4F4F6] truncate">
                          {film.title}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono-meta text-[11px] text-[#8A8A94] shrink-0">
                          <Play className="w-3 h-3 text-[#E5A93C]" />
                          {formatDuration(film.durationSeconds)}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[#8A8A94]">
          Saved Bookmarks ({savedFilms.length})
        </h2>
        {savedFilms.length === 0 ? (
          <EmptyState
            icon={<Bookmark className="w-5 h-5" />}
            title="No bookmarked films"
            description="Tap the bookmark icon on any card to keep it handy for later viewing."
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedFilms.map((film) => (
              <button
                key={film.id}
                type="button"
                onClick={() => onOpenMedia(film)}
                className="p-3 rounded-xl bg-[#131317] kino-hairline hover:border-[#32323B] flex items-center gap-3 text-left cursor-pointer"
              >
                <img
                  src={film.thumbnailUrl}
                  alt={film.title}
                  className="w-24 aspect-video rounded-lg object-cover shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#F4F4F6] line-clamp-2">{film.title}</p>
                  <p className="font-mono-meta text-[10px] text-[#8A8A94] mt-1">
                    {film.creator.name}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
