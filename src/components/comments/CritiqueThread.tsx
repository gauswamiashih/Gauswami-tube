import { useState, type FormEvent } from 'react';
import { ArrowUp, MessageSquare } from 'lucide-react';
import type { CritiqueEntry } from '../../types/workspace';
import { formatDuration } from '../../utils/formatters';

interface CritiqueThreadProps {
  entries: CritiqueEntry[];
  onSubmit: (body: string) => void;
  onSeekTo: (seconds: number) => void;
}

export function CritiqueThread({ entries, onSubmit, onSeekTo }: CritiqueThreadProps) {
  const [body, setBody] = useState('');

  const handlePost = (event: FormEvent) => {
    event.preventDefault();
    if (!body.trim()) return;
    onSubmit(body);
    setBody('');
  };

  return (
    <section className="rounded-2xl bg-[#131317] kino-hairline p-5">
      <div className="flex items-center justify-between pb-4 kino-hairline-b">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-[#E5A93C]" />
          <h2 className="text-sm font-semibold text-[#F4F4F6]">Viewer Critique</h2>
        </div>
        <span className="font-mono-meta text-xs text-[#8A8A94]">{entries.length} notes</span>
      </div>

      <form onSubmit={handlePost} className="mt-4 flex flex-col sm:flex-row gap-2.5">
        <input
          type="text"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Add a thoughtful critique or frame observation..."
          aria-label="Write a critique"
          className="flex-1 h-10 px-3.5 rounded-xl bg-[#0A0A0C] kino-hairline text-sm text-[#F4F4F6] placeholder-[#5B5B66] focus:outline-none focus:border-[#E5A93C]"
        />
        <button
          type="submit"
          className="h-10 px-5 rounded-xl bg-white text-[#0A0A0C] text-xs font-semibold hover:bg-[#F4F4F6] cursor-pointer shrink-0"
        >
          Publish
        </button>
      </form>

      <div className="mt-5 divide-y divide-[#222228]">
        {entries.map((entry) => (
          <article key={entry.id} className="py-4 first:pt-2 last:pb-0 flex gap-3.5">
            <div className="w-8 h-8 rounded-full bg-[#1A1A20] kino-hairline flex items-center justify-center font-mono-meta text-xs text-[#F4F4F6] shrink-0">
              {entry.author.slice(0, 2).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-[#F4F4F6]">{entry.author}</span>
                <span className="font-mono-meta text-[#5B5B66]">{entry.handle}</span>
                <span className="font-mono-meta text-[#5B5B66]">· {entry.createdAt}</span>
                {entry.timestampRef !== undefined && (
                  <button
                    type="button"
                    onClick={() => onSeekTo(entry.timestampRef!)}
                    className="px-1.5 py-0.5 rounded bg-[#E5A93C]/15 font-mono-meta text-[10px] text-[#E5A93C] cursor-pointer"
                  >
                    {formatDuration(entry.timestampRef)}
                  </button>
                )}
              </div>
              <p className="mt-1.5 text-sm text-[#F4F4F6]/90 leading-relaxed">{entry.body}</p>
              <div className="mt-2 inline-flex items-center gap-1 font-mono-meta text-[11px] text-[#8A8A94]">
                <ArrowUp className="w-3 h-3" />
                {entry.upvotes}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
