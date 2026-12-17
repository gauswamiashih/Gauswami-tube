import { useState } from 'react';
import { ArrowLeft, Bookmark, Check, ListPlus } from 'lucide-react';
import type { MediaItem } from '../types/media';
import type { CritiqueEntry, WatchNote } from '../types/workspace';
import { CustomMediaPlayer } from '../components/player/CustomMediaPlayer';
import { WatchNotesPanel } from '../components/notes/WatchNotesPanel';
import { CritiqueThread } from '../components/comments/CritiqueThread';
import { useFocusMode } from '../context/FocusModeContext';
import { formatDuration, formatRelativeDate, formatViewCount } from '../utils/formatters';

interface WatchStagePageProps {
  media: MediaItem;
  startAt?: number;
  upNext: MediaItem[];
  notes: WatchNote[];
  critiques: CritiqueEntry[];
  isSaved: boolean;
  onBackToFeed: (currentSeconds: number) => void;
  onOpenMedia: (media: MediaItem) => void;
  onToggleSave: (mediaId: string) => void;
  onOpenPlaylistModal: (media: MediaItem) => void;
  onAddNote: (timestampSeconds: number, content: string) => void;
  onRemoveNote: (noteId: string) => void;
  onAddCritique: (body: string) => void;
}

export default function WatchStagePage({
  media,
  startAt = 0,
  upNext,
  notes,
  critiques,
  isSaved,
  onBackToFeed,
  onOpenMedia,
  onToggleSave,
  onOpenPlaylistModal,
  onAddNote,
  onRemoveNote,
  onAddCritique,
}: WatchStagePageProps) {
  const { focusMode, toggleFocusMode } = useFocusMode();
  const [currentTime, setCurrentTime] = useState(startAt);
  const [seekTarget, setSeekTarget] = useState(startAt);

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-5 pb-24 md:pb-12">
      <div className={`mb-4 flex items-center justify-between ${focusMode ? 'focus-dimmed' : ''}`}>
        <button
          type="button"
          onClick={() => onBackToFeed(currentTime)}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#8A8A94] hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Stage (dock mini-player)
        </button>

        <span className="font-mono-meta text-[11px] text-[#5B5B66]">{media.aspectLabel}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-5">
          <CustomMediaPlayer
            media={media}
            initialTime={seekTarget}
            focusMode={focusMode}
            onToggleFocusMode={toggleFocusMode}
            onTimeChange={setCurrentTime}
          />

          <div className={`space-y-5 ${focusMode ? 'focus-dimmed' : ''}`}>
            <section className="rounded-2xl bg-[#131317] kino-hairline p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#E5A93C]">
                    {media.category}
                  </span>
                  <h1 className="mt-1 text-xl font-semibold text-[#F4F4F6] tracking-tight">
                    {media.title}
                  </h1>
                  <p className="mt-1.5 font-mono-meta text-xs text-[#8A8A94]">
                    {formatViewCount(media.views)} views · {formatRelativeDate(media.publishedAt)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleSave(media.id)}
                    className={`h-9 px-3.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 kino-hairline cursor-pointer ${
                      isSaved
                        ? 'bg-[#E5A93C]/20 text-[#E5A93C] border-[#E5A93C]/40'
                        : 'bg-[#0A0A0C] text-[#F4F4F6] hover:border-[#32323B]'
                    }`}
                  >
                    {isSaved ? <Check className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                    {isSaved ? 'Saved' : 'Save'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenPlaylistModal(media)}
                    className="h-9 px-3.5 rounded-full bg-[#0A0A0C] kino-hairline text-xs font-medium text-[#F4F4F6] hover:border-[#32323B] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <ListPlus className="w-3.5 h-3.5" />
                    Collect
                  </button>
                </div>
              </div>

              <div className="mt-4 pt-4 kino-hairline-t flex items-center gap-3">
                <img
                  src={media.creator.avatarUrl}
                  alt={media.creator.name}
                  className="w-9 h-9 rounded-full object-cover kino-hairline"
                />
                <div>
                  <p className="text-sm font-medium text-[#F4F4F6]">{media.creator.name}</p>
                  <p className="font-mono-meta text-[11px] text-[#8A8A94]">
                    {media.creator.handle} · {media.creator.subscribersLabel}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm text-[#8A8A94] leading-relaxed">{media.synopsis}</p>

              {media.chapters.length > 0 && (
                <div className="mt-4 pt-4 kino-hairline-t flex flex-wrap gap-2">
                  {media.chapters.map((chapter) => (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => setSeekTarget(chapter.seconds)}
                      className="px-2.5 py-1 rounded-lg bg-[#0A0A0C] kino-hairline hover:border-[#E5A93C] text-xs text-[#F4F4F6] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span className="font-mono-meta text-[11px] text-[#E5A93C]">
                        {formatDuration(chapter.seconds)}
                      </span>
                      <span>{chapter.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </section>

            <CritiqueThread
              entries={critiques}
              onSubmit={onAddCritique}
              onSeekTo={(seconds) => setSeekTarget(seconds)}
            />
          </div>
        </div>

        <aside className={`lg:col-span-4 space-y-5 ${focusMode ? 'focus-dimmed' : ''}`}>
          <WatchNotesPanel
            notes={notes}
            currentTime={currentTime}
            onAddNote={onAddNote}
            onRemoveNote={onRemoveNote}
            onSeekTo={(seconds) => setSeekTarget(seconds)}
          />

          <section className="rounded-2xl bg-[#131317] kino-hairline p-4">
            <h2 className="text-sm font-semibold text-[#F4F4F6] mb-3">Up Next on Stage</h2>
            <div className="space-y-3">
              {upNext.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenMedia(item)}
                  className="w-full flex gap-3 text-left group cursor-pointer rounded-xl p-1.5 hover:bg-[#1A1A20] transition-colors"
                >
                  <div className="relative w-32 aspect-video rounded-lg overflow-hidden bg-[#1A1A20] shrink-0">
                    <img
                      src={item.thumbnailUrl}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 font-mono-meta text-[10px] text-white">
                      {formatDuration(item.durationSeconds)}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[#F4F4F6] group-hover:text-white line-clamp-2 leading-snug">
                      {item.title}
                    </p>
                    <p className="font-mono-meta text-[10px] text-[#8A8A94] mt-1">
                      {item.creator.name}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
