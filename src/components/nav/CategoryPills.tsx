import type { MediaCategory } from '../../types/media';
import { MEDIA_CATEGORIES } from '../../data/critiques';

interface CategoryPillsProps {
  selected: MediaCategory;
  onSelect: (category: MediaCategory) => void;
}

export function CategoryPills({ selected, onSelect }: CategoryPillsProps) {
  return (
    <div
      className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1"
      role="tablist"
      aria-label="Media categories"
    >
      {MEDIA_CATEGORIES.map((category) => {
        const isActive = selected === category;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(category)}
            className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
              isActive
                ? 'bg-[#FFFFFF] text-[#0A0A0C]'
                : 'bg-[#131317] text-[#8A8A94] kino-hairline hover:text-[#F4F4F6] hover:border-[#32323B]'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
