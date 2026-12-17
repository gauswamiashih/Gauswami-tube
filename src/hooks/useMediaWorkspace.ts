import { useCallback, useState } from 'react';
import type { CritiqueEntry, Playlist, WatchNote } from '../types/workspace';
import { INITIAL_CRITIQUES } from '../data/critiques';
import { readStorage, writeStorage } from '../utils/storage';

const KEYS = {
  notes: 'kino.watchNotes.v1',
  playlists: 'kino.playlists.v1',
  critiques: 'kino.critiques.v1',
  savedIds: 'kino.savedIds.v1',
};

const DEFAULT_PLAYLISTS: Playlist[] = [
  {
    id: 'pl-evening',
    name: 'Late Night Cinema',
    description: 'Slow-paced architectural and documentary films',
    mediaIds: ['obsidian-horizon', 'nordic-rail-nights'],
    createdAt: '2026-12-10',
  },
];

export function useMediaWorkspace() {
  const [notes, setNotes] = useState<WatchNote[]>(() => readStorage(KEYS.notes, []));
  const [playlists, setPlaylists] = useState<Playlist[]>(() =>
    readStorage(KEYS.playlists, DEFAULT_PLAYLISTS)
  );
  const [critiques, setCritiques] = useState<CritiqueEntry[]>(() =>
    readStorage(KEYS.critiques, INITIAL_CRITIQUES)
  );
  const [savedIds, setSavedIds] = useState<string[]>(() => readStorage(KEYS.savedIds, []));

  const addNote = useCallback((mediaId: string, timestampSeconds: number, content: string) => {
    const trimmed = content.trim();
    if (!trimmed) return;
    setNotes((prev) => {
      const next: WatchNote[] = [
        {
          id: `note-${Date.now()}`,
          mediaId,
          timestampSeconds: Math.floor(timestampSeconds),
          content: trimmed,
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ];
      writeStorage(KEYS.notes, next);
      return next;
    });
  }, []);

  const removeNote = useCallback((noteId: string) => {
    setNotes((prev) => {
      const next = prev.filter((item) => item.id !== noteId);
      writeStorage(KEYS.notes, next);
      return next;
    });
  }, []);

  const toggleSaved = useCallback((mediaId: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(mediaId)
        ? prev.filter((id) => id !== mediaId)
        : [...prev, mediaId];
      writeStorage(KEYS.savedIds, next);
      return next;
    });
  }, []);

  const createPlaylist = useCallback((name: string, description: string, initialMediaId?: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setPlaylists((prev) => {
      const next: Playlist[] = [
        {
          id: `pl-${Date.now()}`,
          name: trimmed,
          description: description.trim() || 'Curated personal collection',
          mediaIds: initialMediaId ? [initialMediaId] : [],
          createdAt: new Date().toISOString().slice(0, 10),
        },
        ...prev,
      ];
      writeStorage(KEYS.playlists, next);
      return next;
    });
  }, []);

  const toggleMediaInPlaylist = useCallback((playlistId: string, mediaId: string) => {
    setPlaylists((prev) => {
      const next = prev.map((pl) => {
        if (pl.id !== playlistId) return pl;
        const exists = pl.mediaIds.includes(mediaId);
        return {
          ...pl,
          mediaIds: exists
            ? pl.mediaIds.filter((id) => id !== mediaId)
            : [...pl.mediaIds, mediaId],
        };
      });
      writeStorage(KEYS.playlists, next);
      return next;
    });
  }, []);

  const addCritique = useCallback((mediaId: string, body: string, timestampRef?: number) => {
    const trimmed = body.trim();
    if (!trimmed) return;
    setCritiques((prev) => {
      const next: CritiqueEntry[] = [
        {
          id: `cr-${Date.now()}`,
          mediaId,
          author: 'Studio Guest',
          handle: '@guest',
          createdAt: 'Just now',
          body: trimmed,
          upvotes: 1,
          timestampRef,
        },
        ...prev,
      ];
      writeStorage(KEYS.critiques, next);
      return next;
    });
  }, []);

  return {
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
  };
}
