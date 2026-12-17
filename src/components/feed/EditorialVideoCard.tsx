import { Bookmark, Check, ListPlus } from 'lucide-react';
import type { MediaItem } from '../../types/media';
import { formatDuration, formatRelativeDate, formatViewCount } from '../../utils/formatters';

interface EditorialVideoCardProps {
  item: MediaItem;
  isSaved: boolean;
  onOpen: (item: MediaItem) => void;
  onToggleSave: (mediaId: string) => void;
  onAddToPlaylist: (item: MediaItem) => void;
}

export function EditorialVideoCard({
  item,
  isSaved,
  onOpen,
  onToggleSave,
  onAddToPlaylist,
}: EditorialVideoCardProps) {
  return (
    <article className="group rounded-xl bg-[#131317] kino-hairline hover:border-[#32323B] transition-all overflow-hidden flex flex-col">
      <button
        type="button"
        onClick={() => onOpen(item)}
        className="relative aspect-video w-full overflow-hidden bg-[#1A1A20] cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]"
      >
        <img
          src={item.thumbnailUrl}
          alt={item.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-[#0A0A0C]/80 kino-hairline font-mono-meta text-[10px] uppercase tracking-wider text-[#F4F4F6]">
          {item.category}
        </span>
        <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-[#0A0A0C]/85 kino-hairline font-mono-meta text-[11px] text-[#F4F4F6]">
          {formatDuration(item.durationSeconds)}
        </span>
      </button>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={() => onOpen(item)}
            className="text-left cursor-pointer"
          >
            <h3 className="text-[15px] font-semibold leading-snug text-[#F4F4F6] group-hover:text-white line-clamp-2">
              {item.title}
            </h3>
          </button>
          <p className="mt-1.5 text-xs text-[#8A8A94] line-clamp-2 leading-relaxed">
            {item.synopsis}
          </p>
        </div>

        <div className="pt-3 kino-hairline-t flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src={item.creator.avatarUrl}
              alt={item.creator.name}
              loading="lazy"
              decoding="async"
              className="w-6 h-6 rounded-full object-cover kino-hairline shrink-0"
            />
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#F4F4F6] truncate">{item.creator.name}</p>
              <p className="font-mono-meta text-[10px] text-[#8A8A94] truncate">
                {formatViewCount(item.views)} · {formatRelativeDate(item.publishedAt)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(item.id)}
              aria-label={isSaved ? 'Remove from saved' : 'Save film'}
              title={isSaved ? 'Saved' : 'Save'}
              className={`w-7 h-7 rounded-md flex items-center justify-center transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-[#E5A93C]/20 text-[#E5A93C]'
                  : 'text-[#8A8A94] hover:text-white hover:bg-[#1A1A20]'
              }`}
            >
              {isSaved ? <Check className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => onAddToPlaylist(item)}
              aria-label="Add to collection"
              title="Add to collection"
              className="w-7 h-7 rounded-md flex items-center justify-center text-[#8A8A94] hover:text-white hover:bg-[#1A1A20] transition-colors cursor-pointer"
            >
              <ListPlus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
