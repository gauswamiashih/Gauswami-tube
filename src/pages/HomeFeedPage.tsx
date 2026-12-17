import { useMemo } from 'react';
import { Film } from 'lucide-react';
import type { MediaCategory, MediaItem } from '../types/media';
import { CategoryPills } from '../components/nav/CategoryPills';
import { FeaturedSpotlight } from '../components/feed/FeaturedSpotlight';
import { CuratedGrid } from '../components/feed/CuratedGrid';
import { EmptyState } from '../components/ui/EmptyState';

interface HomeFeedPageProps {
  catalog: MediaItem[];
  category: MediaCategory;
  searchQuery: string;
  savedIds: string[];
  onCategoryChange: (category: MediaCategory) => void;
  onResetFilters: () => void;
  onOpenMedia: (item: MediaItem) => void;
  onToggleSave: (mediaId: string) => void;
  onAddToPlaylist: (item: MediaItem) => void;
}

export default function HomeFeedPage({
  catalog,
  category,
  searchQuery,
  savedIds,
  onCategoryChange,
  onResetFilters,
  onOpenMedia,
  onToggleSave,
  onAddToPlaylist,
}: HomeFeedPageProps) {
  const featured = useMemo(() => catalog.find((item) => item.featured) ?? catalog[0], [catalog]);

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return catalog.filter((item) => {
      const matchesCategory = category === 'All' || item.category === category;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.synopsis.toLowerCase().includes(query) ||
        item.creator.name.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [catalog, category, searchQuery]);

  const showSpotlight = category === 'All' && !searchQuery.trim() && featured;

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-5 pb-24 md:pb-12">
      <div className="mb-6">
        <CategoryPills selected={category} onSelect={onCategoryChange} />
      </div>

      {showSpotlight && <FeaturedSpotlight item={featured} onPlay={onOpenMedia} />}

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-[#8A8A94] font-mono-meta">
          {searchQuery ? `Results (${filtered.length})` : `${category} Selection`}
        </h2>
        <span className="font-mono-meta text-xs text-[#5B5B66]">{filtered.length} titles</span>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Film className="w-5 h-5" />}
          title="No matching films"
          description="Try clearing your search filter or switching to another curated category."
          action={
            <button
              type="button"
              onClick={onResetFilters}
              className="px-4 py-2 rounded-full bg-white text-[#0A0A0C] text-xs font-semibold cursor-pointer"
            >
              Reset filters
            </button>
          }
        />
      ) : (
        <CuratedGrid
          items={filtered}
          savedIds={savedIds}
          onOpen={onOpenMedia}
          onToggleSave={onToggleSave}
          onAddToPlaylist={onAddToPlaylist}
        />
      )}
    </main>
  );
}
