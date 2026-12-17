import { useState, type FormEvent } from 'react';
import { Clock, Plus, Trash2 } from 'lucide-react';
import type { WatchNote } from '../../types/workspace';
import { formatDuration } from '../../utils/formatters';

interface WatchNotesPanelProps {
  notes: WatchNote[];
  currentTime: number;
  onAddNote: (timestampSeconds: number, content: string) => void;
  onRemoveNote: (noteId: string) => void;
  onSeekTo: (seconds: number) => void;
}

export function WatchNotesPanel({
  notes,
  currentTime,
  onAddNote,
  onRemoveNote,
  onSeekTo,
}: WatchNotesPanelProps) {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!draft.trim()) return;
    onAddNote(currentTime, draft);
    setDraft('');
  };

  return (
    <section className="rounded-2xl bg-[#131317] kino-hairline p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-[#F4F4F6]">Watch Notes</h2>
          <p className="text-xs text-[#8A8A94]">Timestamped personal annotations</p>
        </div>
        <span className="px-2 py-0.5 rounded bg-[#1A1A20] kino-hairline font-mono-meta text-[11px] text-[#E5A93C]">
          @ {formatDuration(currentTime)}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Capture a thought at this frame..."
          aria-label="New watch note"
          className="flex-1 h-9 px-3 rounded-lg bg-[#0A0A0C] kino-hairline text-xs text-[#F4F4F6] placeholder-[#5B5B66] focus:outline-none focus:border-[#E5A93C]"
        />
        <button
          type="submit"
          aria-label="Save note"
          className="px-3 h-9 rounded-lg bg-white text-[#0A0A0C] text-xs font-semibold inline-flex items-center gap-1 hover:bg-[#F4F4F6] cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Pin
        </button>
      </form>

      {notes.length === 0 ? (
        <p className="text-xs text-[#5B5B66] py-3 text-center">
          No pinned notes yet. Notes stay saved locally per film.
        </p>
      ) : (
        <ul className="space-y-2 max-h-64 overflow-y-auto pr-1">
          {notes.map((note) => (
            <li
              key={note.id}
              className="p-3 rounded-xl bg-[#0A0A0C] kino-hairline flex items-start justify-between gap-2"
            >
              <div className="min-w-0">
                <button
                  type="button"
                  onClick={() => onSeekTo(note.timestampSeconds)}
                  className="inline-flex items-center gap-1 font-mono-meta text-[11px] text-[#E5A93C] hover:underline cursor-pointer mb-1"
                >
                  <Clock className="w-3 h-3" />
                  {formatDuration(note.timestampSeconds)}
                </button>
                <p className="text-xs text-[#F4F4F6] leading-relaxed">{note.content}</p>
              </div>
              <button
                type="button"
                onClick={() => onRemoveNote(note.id)}
                aria-label="Delete watch note"
                className="p-1 text-[#5B5B66] hover:text-red-400 cursor-pointer shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
