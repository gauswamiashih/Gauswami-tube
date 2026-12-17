import { lazy, Suspense, useEffect, useState } from 'react';
import { CURATED_CATALOG } from './data/catalog';
import type { MediaCategory, MediaItem } from './types/media';
import type { AppRoute } from './types/workspace';
import { useMediaWorkspace } from './hooks/useMediaWorkspace';
import { FocusModeProvider } from './context/FocusModeContext';
import { PlaybackProvider } from './context/PlaybackContext';
import { usePlayback } from './context/playbackStore';
import { TopCommandBar } from './components/nav/TopCommandBar';
import { MobileNavBar } from './components/nav/MobileNavBar';
import { MiniPlayer } from './components/player/MiniPlayer';
import { ShortcutsModal } from './components/player/ShortcutsModal';
import { PlaylistModal } from './components/playlists/PlaylistModal';
import { RouteFallback } from './components/ui/RouteFallback';

const HomeFeedPage = lazy(() => import('./pages/HomeFeedPage'));
const WatchStagePage = lazy(() => import('./pages/WatchStagePage'));
const PlaylistsPage = lazy(() => import('./pages/PlaylistsPage'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));

function parseRouteFromPath(): AppRoute {
  const path = window.location.pathname;
  if (path.startsWith('/watch/')) {
    const mediaId = decodeURIComponent(path.replace('/watch/', ''));
    return { view: 'watch', mediaId };
  }
  if (path === '/playlists') return { view: 'playlists' };
  if (path === '/settings') return { view: 'settings' };
  return { view: 'feed' };
}

function KinoShell() {
  const [route, setRoute] = useState<AppRoute>(() => parseRouteFromPath());
  const [category, setCategory] = useState<MediaCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [playlistTarget, setPlaylistTarget] = useState<MediaItem | null>(null);

  const { setMiniPlayer } = usePlayback();
  const {
    notes,
    playlists,
    critiques,
    savedIds,
    addNote,
    removeNote,
    toggleSaved,
    createPlaylist,
    toggleMediaInPlaylist,
    addCritique,
  } = useMediaWorkspace();

  const navigate = (next: AppRoute) => {
    setRoute(next);
    const url =
      next.view === 'watch'
        ? `/watch/${encodeURIComponent(next.mediaId)}`
        : next.view === 'playlists'
          ? '/playlists'
          : next.view === 'settings'
            ? '/settings'
            : '/';
    if (window.location.pathname !== url) {
      window.history.pushState(null, '', url);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onPopState = () => setRoute(parseRouteFromPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openMedia = (item: MediaItem, startAt = 0) => {
    setMiniPlayer(null, 0);
    navigate({ view: 'watch', mediaId: item.id, startAt });
  };

  const activeWatchMedia =
    route.view === 'watch'
      ? CURATED_CATALOG.find((m) => m.id === route.mediaId) ?? CURATED_CATALOG[0]
      : null;

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F4F4F6]">
      <TopCommandBar
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          if (route.view !== 'feed') navigate({ view: 'feed' });
        }}
        onNavigateFeed={() => navigate({ view: 'feed' })}
        onNavigatePlaylists={() => navigate({ view: 'playlists' })}
        onNavigateSettings={() => navigate({ view: 'settings' })}
        onOpenShortcuts={() => setShortcutsOpen(true)}
        activeView={route.view}
      />

      <Suspense fallback={<RouteFallback />}>
        {route.view === 'feed' && (
          <HomeFeedPage
            catalog={CURATED_CATALOG}
            category={category}
            searchQuery={searchQuery}
            savedIds={savedIds}
            onCategoryChange={setCategory}
            onResetFilters={() => {
              setCategory('All');
              setSearchQuery('');
            }}
            onOpenMedia={(item) => openMedia(item)}
            onToggleSave={toggleSaved}
            onAddToPlaylist={setPlaylistTarget}
          />
        )}

        {route.view === 'watch' && activeWatchMedia && (
          <WatchStagePage
            media={activeWatchMedia}
            startAt={route.startAt}
            upNext={CURATED_CATALOG.filter((m) => m.id !== activeWatchMedia.id)}
            notes={notes.filter((n) => n.mediaId === activeWatchMedia.id)}
            critiques={critiques.filter((c) => c.mediaId === activeWatchMedia.id)}
            isSaved={savedIds.includes(activeWatchMedia.id)}
            onBackToFeed={(seconds) => {
              setMiniPlayer(activeWatchMedia, seconds);
              navigate({ view: 'feed' });
            }}
            onOpenMedia={(item) => openMedia(item)}
            onToggleSave={toggleSaved}
            onOpenPlaylistModal={setPlaylistTarget}
            onAddNote={(ts, content) => addNote(activeWatchMedia.id, ts, content)}
            onRemoveNote={removeNote}
            onAddCritique={(body) => addCritique(activeWatchMedia.id, body)}
          />
        )}

        {route.view === 'playlists' && (
          <PlaylistsPage
            catalog={CURATED_CATALOG}
            playlists={playlists}
            savedIds={savedIds}
            onCreatePlaylist={createPlaylist}
            onOpenMedia={(item) => openMedia(item)}
          />
        )}

        {route.view === 'settings' && (
          <SettingsPage onOpenShortcuts={() => setShortcutsOpen(true)} />
        )}
      </Suspense>

      {route.view !== 'watch' && (
        <MiniPlayer
          onExpand={(mediaId, time) => navigate({ view: 'watch', mediaId, startAt: time })}
        />
      )}

      <MobileNavBar activeView={route.view} onNavigate={navigate} />

      <ShortcutsModal open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />

      <PlaylistModal
        media={playlistTarget}
        playlists={playlists}
        onClose={() => setPlaylistTarget(null)}
        onToggleMedia={toggleMediaInPlaylist}
        onCreatePlaylist={createPlaylist}
      />
    </div>
  );
}

export default function App() {
  return (
    <FocusModeProvider>
      <PlaybackProvider>
        <KinoShell />
      </PlaybackProvider>
    </FocusModeProvider>
  );
}
