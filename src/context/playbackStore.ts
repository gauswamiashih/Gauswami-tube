import { createContext, useContext } from 'react';
import type { MediaItem } from '../types/media';

export interface PlaybackContextValue {
  miniMedia: MediaItem | null;
  miniTime: number;
  setMiniPlayer: (media: MediaItem | null, currentTime?: number) => void;
  updateMiniTime: (seconds: number) => void;
}

export const PlaybackContext = createContext<PlaybackContextValue | null>(null);

export function usePlayback() {
  const ctx = useContext(PlaybackContext);
  if (!ctx) {
    throw new Error('usePlayback must be used inside PlaybackProvider');
  }
  return ctx;
}
