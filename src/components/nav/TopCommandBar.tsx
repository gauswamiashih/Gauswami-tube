import { useRef } from 'react';
import { Bookmark, Keyboard, Search, Settings, X } from 'lucide-react';
import { BrandMark } from '../ui/BrandMark';
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts';

interface TopCommandBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onNavigateFeed: () => void;
  onNavigatePlaylists: () => void;
  onNavigateSettings: () => void;
  onOpenShortcuts: () => void;
  activeView: string;
}

export function TopCommandBar({
  searchQuery,
  onSearchChange,
  onNavigateFeed,
  onNavigatePlaylists,
  onNavigateSettings,
  onOpenShortcuts,
  activeView,
}: TopCommandBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useKeyboardShortcuts({
    onSearchFocus: () => inputRef.current?.focus(),
    onToggleShortcuts: onOpenShortcuts,
  });

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0C]/90 backdrop-blur-md kino-hairline-b pt-safe">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onNavigateFeed}
          className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C] rounded-lg p-1 -ml-1"
          aria-label="Kino Home"
        >
          <BrandMark />
        </button>

        <div className="flex-1 max-w-md mx-auto">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-[#8A8A94] absolute left-3.5 pointer-events-none" />
            <input
              ref={inputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search films, studios, topics..."
              aria-label="Search media catalog"
              className="w-full h-10 pl-10 pr-16 rounded-full bg-[#131317] kino-hairline text-sm text-[#F4F4F6] placeholder-[#5B5B66] focus:outline-none focus:border-[#E5A93C] transition-colors"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-3 p-1 text-[#8A8A94] hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded bg-[#1A1A20] kino-hairline font-mono-meta text-[10px] text-[#8A8A94] absolute right-3 pointer-events-none">
                /
              </kbd>
            )}
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-1.5" aria-label="Primary navigation">
          <button
            type="button"
            onClick={onNavigatePlaylists}
            className={`inline-flex items-center gap-2 h-9 px-3.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
              activeView === 'playlists'
                ? 'bg-white text-[#0A0A0C]'
                : 'bg-[#131317] text-[#F4F4F6] kino-hairline hover:border-[#32323B]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            Collections
          </button>
          <button
            type="button"
            onClick={onOpenShortcuts}
            aria-label="Keyboard shortcuts"
            title="Keyboard shortcuts (?)"
            className="w-9 h-9 rounded-full bg-[#131317] kino-hairline flex items-center justify-center text-[#8A8A94] hover:text-white hover:border-[#32323B] transition-colors cursor-pointer"
          >
            <Keyboard className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onNavigateSettings}
            aria-label="Settings"
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              activeView === 'settings'
                ? 'bg-white text-[#0A0A0C]'
                : 'bg-[#131317] kino-hairline text-[#8A8A94] hover:text-white hover:border-[#32323B]'
            }`}
          >
            <Settings className="w-4 h-4" />
          </button>
        </nav>
      </div>
    </header>
  );
}
