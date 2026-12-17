import { Play } from 'lucide-react';
import type { MediaItem } from '../../types/media';
import { formatDuration } from '../../utils/formatters';

interface FeaturedSpotlightProps {
  item: MediaItem;
  onPlay: (item: MediaItem) => void;
}

export function FeaturedSpotlight({ item, onPlay }: FeaturedSpotlightProps) {
  return (
    <section className="relative rounded-2xl overflow-hidden bg-[#131317] kino-hairline mb-7">
      <div className="grid lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 relative aspect-video lg:aspect-auto lg:min-h-[300px] overflow-hidden bg-[#1A1A20]">
          <img
            src={item.thumbnailUrl}
            alt={item.title}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#131317]/95 hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131317] via-transparent to-transparent lg:hidden" />
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5A93C]" />
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#E5A93C]">
                Editorial Spotlight
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#F4F4F6] leading-snug">
              {item.title}
            </h1>
            <p className="mt-3 text-sm text-[#8A8A94] leading-relaxed">{item.synopsis}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 kino-hairline-t">
            <div className="font-mono-meta text-xs text-[#8A8A94]">
              {item.aspectLabel} · {formatDuration(item.durationSeconds)}
            </div>
            <button
              type="button"
              onClick={() => onPlay(item)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0A0A0C] text-xs font-semibold hover:bg-[#F4F4F6]/90 transition-colors cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Watch Film
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
