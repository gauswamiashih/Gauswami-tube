import { useState, type FormEvent } from 'react';
import { Check, Plus, X } from 'lucide-react';
import type { MediaItem } from '../../types/media';
import type { Playlist } from '../../types/workspace';

interface PlaylistModalProps {
  media: MediaItem | null;
  playlists: Playlist[];
  onClose: () => void;
  onToggleMedia: (playlistId: string, mediaId: string) => void;
  onCreatePlaylist: (name: string, description: string, initialMediaId?: string) => void;
}

export function PlaylistModal({
  media,
  playlists,
  onClose,
  onToggleMedia,
  onCreatePlaylist,
}: PlaylistModalProps) {
  const [name, setName] = useState('');

  if (!media) return null;

  const handleCreate = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return;
    onCreatePlaylist(name, 'Personal curated collection', media.id);
    setName('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Save to collection"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[#131317] kino-hairline p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 kino-hairline-b">
          <div>
            <h2 className="text-base font-semibold text-[#F4F4F6]">Save to Collection</h2>
            <p className="text-xs text-[#8A8A94] truncate max-w-[280px]">{media.title}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full bg-[#1A1A20] kino-hairline flex items-center justify-center text-[#8A8A94] hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <ul className="mt-4 space-y-2 max-h-56 overflow-y-auto">
          {playlists.map((pl) => {
            const added = pl.mediaIds.includes(media.id);
            return (
              <li key={pl.id}>
                <button
                  type="button"
                  onClick={() => onToggleMedia(pl.id, media.id)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0A0C] kino-hairline hover:border-[#32323B] flex items-center justify-between text-left cursor-pointer"
                >
                  <div>
                    <p className="text-sm font-medium text-[#F4F4F6]">{pl.name}</p>
                    <p className="font-mono-meta text-[11px] text-[#8A8A94]">
                      {pl.mediaIds.length} films
                    </p>
                  </div>
                  <span
                    className={`w-6 h-6 rounded-md flex items-center justify-center ${
                      added ? 'bg-[#E5A93C] text-[#0A0A0C]' : 'bg-[#1A1A20] text-[#5B5B66]'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <form onSubmit={handleCreate} className="mt-4 pt-4 kino-hairline-t flex gap-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="New collection title..."
            aria-label="New collection title"
            className="flex-1 h-9 px-3 rounded-lg bg-[#0A0A0C] kino-hairline text-xs text-[#F4F4F6] placeholder-[#5B5B66] focus:outline-none focus:border-[#E5A93C]"
          />
          <button
            type="submit"
            className="px-3.5 h-9 rounded-lg bg-white text-[#0A0A0C] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Create
          </button>
        </form>
      </div>
    </div>
  );
}
