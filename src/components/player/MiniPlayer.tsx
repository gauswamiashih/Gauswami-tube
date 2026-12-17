import { Maximize2, X } from 'lucide-react';
import { usePlayback } from '../../context/PlaybackContext';
import { formatDuration } from '../../utils/formatters';

interface MiniPlayerProps {
  onExpand: (mediaId: string, time: number) => void;
}

export function MiniPlayer({ onExpand }: MiniPlayerProps) {
  const { miniMedia, miniTime, setMiniPlayer } = usePlayback();

  if (!miniMedia) return null;

  return (
    <aside
      aria-label="Docked mini player"
      className="fixed bottom-16 md:bottom-5 right-4 z-40 w-72 rounded-xl bg-[#131317]/95 backdrop-blur-md kino-hairline shadow-2xl overflow-hidden"
    >
      <div className="flex items-center gap-3 p-2.5">
        <button
          type="button"
          onClick={() => onExpand(miniMedia.id, miniTime)}
          className="relative w-20 aspect-video rounded-lg overflow-hidden bg-[#1A1A20] shrink-0 cursor-pointer"
        >
          <img
            src={miniMedia.thumbnailUrl}
            alt={miniMedia.title}
            className="w-full h-full object-cover"
          />
        </button>

        <div className="min-w-0 flex-1">
          <button
            type="button"
            onClick={() => onExpand(miniMedia.id, miniTime)}
            className="text-left w-full cursor-pointer"
          >
            <p className="text-xs font-medium text-[#F4F4F6] truncate">{miniMedia.title}</p>
            <p className="font-mono-meta text-[10px] text-[#E5A93C] mt-0.5">
              Resume · {formatDuration(miniTime)}
            </p>
          </button>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onExpand(miniMedia.id, miniTime)}
            aria-label="Return to theater stage"
            className="w-7 h-7 rounded-md text-[#8A8A94] hover:text-white hover:bg-[#1A1A20] flex items-center justify-center cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setMiniPlayer(null, 0)}
            aria-label="Dismiss mini player"
            className="w-7 h-7 rounded-md text-[#8A8A94] hover:text-white hover:bg-[#1A1A20] flex items-center justify-center cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
