import { Keyboard, ShieldCheck, Smartphone } from 'lucide-react';
import { useFocusMode } from '../context/FocusModeContext';

export default function SettingsPage({ onOpenShortcuts }: { onOpenShortcuts: () => void }) {
  const { focusMode, toggleFocusMode } = useFocusMode();

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-24 md:pb-12 space-y-5">
      <div>
        <h1 className="text-xl font-semibold text-[#F4F4F6]">Stage Preferences</h1>
        <p className="text-sm text-[#8A8A94] mt-1">
          Configure viewing behavior, shortcuts, and local storage preferences.
        </p>
      </div>

      <section className="rounded-2xl bg-[#131317] kino-hairline divide-y divide-[#222228]">
        <div className="p-5 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-medium text-[#F4F4F6]">Default Focus Mode</h2>
            <p className="text-xs text-[#8A8A94] mt-0.5">
              Dim navigation and side panels while watching films.
            </p>
          </div>
          <button
            type="button"
            onClick={toggleFocusMode}
            className={`px-4 h-9 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
              focusMode
                ? 'bg-[#E5A93C] text-[#0A0A0C]'
                : 'bg-[#1A1A20] kino-hairline text-[#F4F4F6]'
            }`}
          >
            {focusMode ? 'Enabled' : 'Disabled'}
          </button>
        </div>

        <div className="p-5 flex items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Keyboard className="w-4 h-4 text-[#E5A93C] mt-0.5" />
            <div>
              <h2 className="text-sm font-medium text-[#F4F4F6]">Keyboard Shortcuts</h2>
              <p className="text-xs text-[#8A8A94] mt-0.5">
                Inspect all playback and navigation hotkeys.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenShortcuts}
            className="px-4 h-9 rounded-full bg-[#1A1A20] kino-hairline text-xs font-medium text-[#F4F4F6] hover:border-[#32323B] cursor-pointer"
          >
            View Keys
          </button>
        </div>

        <div className="p-5 flex items-start gap-3">
          <Smartphone className="w-4 h-4 text-[#E5A93C] mt-0.5" />
          <div>
            <h2 className="text-sm font-medium text-[#F4F4F6]">Mobile &amp; Native APK Runtime</h2>
            <p className="text-xs text-[#8A8A94] mt-0.5">
              Built with responsive safe-area insets and Capacitor Android bridge support.
            </p>
          </div>
        </div>

        <div className="p-5 flex items-start gap-3">
          <ShieldCheck className="w-4 h-4 text-[#E5A93C] mt-0.5" />
          <div>
            <h2 className="text-sm font-medium text-[#F4F4F6]">Local-First Privacy</h2>
            <p className="text-xs text-[#8A8A94] mt-0.5">
              Watch notes, bookmarks, and collections remain stored locally in browser storage.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
