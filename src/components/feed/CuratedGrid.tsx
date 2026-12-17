import type { MediaItem } from '../../types/media';
import { EditorialVideoCard } from './EditorialVideoCard';

interface CuratedGridProps {
  items: MediaItem[];
  savedIds: string[];
  onOpen: (item: MediaItem) => void;
  onToggleSave: (mediaId: string) => void;
  onAddToPlaylist: (item: MediaItem) => void;
}

export function CuratedGrid({
  items,
  savedIds,
  onOpen,
  onToggleSave,
  onAddToPlaylist,
}: CuratedGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {items.map((item) => (
        <EditorialVideoCard
          key={item.id}
          item={item}
          isSaved={savedIds.includes(item.id)}
          onOpen={onOpen}
          onToggleSave={onToggleSave}
          onAddToPlaylist={onAddToPlaylist}
        />
      ))}
    </div>
  );
}
