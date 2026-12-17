import { X } from 'lucide-react';

const SHORTCUTS = [
  { key: 'Space / K', action: 'Play or pause playback' },
  { key: 'J / L', action: 'Seek backward or forward 10s' },
  { key: 'M', action: 'Toggle audio mute' },
  { key: 'F', action: 'Toggle fullscreen stage' },
  { key: 'C', action: 'Toggle Focus Mode' },
  { key: '/', action: 'Focus catalog search' },
  { key: '?', action: 'Open or close shortcuts' },
];

export function ShortcutsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Keyboard shortcuts"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[#131317] kino-hairline p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 kino-hairline-b">
          <div>
            <h2 className="text-base font-semibold text-[#F4F4F6]">Keyboard Controls</h2>
            <p className="text-xs text-[#8A8A94] mt-0.5">Navigate Kino without touching the mouse</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shortcuts dialog"
            className="w-8 h-8 rounded-full bg-[#1A1A20] kino-hairline flex items-center justify-center text-[#8A8A94] hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <ul className="mt-4 divide-y divide-[#222228]">
          {SHORTCUTS.map((item) => (
            <li key={item.key} className="py-2.5 flex items-center justify-between gap-4 text-sm">
              <span className="text-[#8A8A94]">{item.action}</span>
              <kbd className="px-2 py-1 rounded bg-[#1A1A20] kino-hairline font-mono-meta text-xs text-[#F4F4F6]">
                {item.key}
              </kbd>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
