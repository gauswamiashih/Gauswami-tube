import { Bookmark, Film, Settings } from 'lucide-react';
import type { AppRoute } from '../../types/workspace';

interface MobileNavBarProps {
  activeView: AppRoute['view'];
  onNavigate: (route: AppRoute) => void;
}

export function MobileNavBar({ activeView, onNavigate }: MobileNavBarProps) {
  const items: { view: AppRoute['view']; label: string; icon: typeof Film; route: AppRoute }[] = [
    { view: 'feed', label: 'Stage', icon: Film, route: { view: 'feed' } },
    { view: 'playlists', label: 'Collections', icon: Bookmark, route: { view: 'playlists' } },
    { view: 'settings', label: 'Preferences', icon: Settings, route: { view: 'settings' } },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0A0A0C]/95 backdrop-blur-md kino-hairline-t pb-safe"
      aria-label="Mobile navigation"
    >
      <div className="grid grid-cols-3 h-14">
        {items.map(({ view, label, icon: Icon, route }) => {
          const isActive = activeView === view;
          return (
            <button
              key={view}
              type="button"
              onClick={() => onNavigate(route)}
              className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors cursor-pointer ${
                isActive ? 'text-[#E5A93C]' : 'text-[#8A8A94]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
