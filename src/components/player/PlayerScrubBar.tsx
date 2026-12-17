import { useRef, useState } from 'react';
import { formatDuration } from '../../utils/formatters';

interface PlayerScrubBarProps {
  currentTime: number;
  duration: number;
  onSeek: (seconds: number) => void;
}

export function PlayerScrubBar({ currentTime, duration, onSeek }: PlayerScrubBarProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [hoverTime, setHoverTime] = useState<number | null>(null);
  const [hoverPercent, setHoverPercent] = useState(0);

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const computeTimeFromPointer = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || duration <= 0) return { time: 0, pct: 0 };
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    return { time: ratio * duration, pct: ratio * 100 };
  };

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label="Seek timeline"
      aria-valuemin={0}
      aria-valuemax={Math.floor(duration)}
      aria-valuenow={Math.floor(currentTime)}
      onClick={(e) => {
        const { time } = computeTimeFromPointer(e.clientX);
        onSeek(time);
      }}
      onMouseMove={(e) => {
        const { time, pct } = computeTimeFromPointer(e.clientX);
        setHoverTime(time);
        setHoverPercent(pct);
      }}
      onMouseLeave={() => setHoverTime(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') onSeek(Math.min(duration, currentTime + 5));
        if (e.key === 'ArrowLeft') onSeek(Math.max(0, currentTime - 5));
      }}
      className="relative h-6 flex items-center cursor-pointer group focus:outline-none"
    >
      {hoverTime !== null && (
        <div
          style={{ left: `${hoverPercent}%` }}
          className="absolute -top-7 -translate-x-1/2 px-2 py-0.5 rounded bg-[#131317] kino-hairline font-mono-meta text-[10px] text-[#F4F4F6] pointer-events-none"
        >
          {formatDuration(hoverTime)}
        </div>
      )}

      <div className="w-full h-1 group-hover:h-1.5 transition-all rounded-full bg-white/20 overflow-hidden">
        <div
          style={{ width: `${progress}%` }}
          className="h-full bg-[#E5A93C] rounded-full transition-[width] duration-75"
        />
      </div>

      <div
        style={{ left: `${progress}%` }}
        className="w-3 h-3 rounded-full bg-[#E5A93C] border-2 border-[#0A0A0C] absolute -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
      />
    </div>
  );
}
