import { createContext, useContext, useState, type ReactNode } from 'react';
import type { MediaItem } from '../types/media';

interface PlaybackContextValue {
  miniMedia: MediaItem | null;
  miniTime: number;
  setMiniPlayer: (media: MediaItem | null, currentTime?: number) => void;
  updateMiniTime: (seconds: number) => void;
}

const PlaybackContext = createContext<PlaybackContextValue | null>(null);

export function PlaybackProvider({ children }: { children: ReactNode }) {
  const [miniMedia, setMiniMedia] = useState<MediaItem | null>(null);
  const [miniTime, setMiniTime] = useState(0);

  const setMiniPlayer = (media: MediaItem | null, currentTime = 0) => {
    setMiniMedia(media);
    setMiniTime(currentTime);
  };

  return (
    <PlaybackContext.Provider
      value={{
        miniMedia,
        miniTime,
        setMiniPlayer,
        updateMiniTime: setMiniTime,
      }}
    >
      {children}
    </PlaybackContext.Provider>
  );
}

export function usePlayback() {
  const ctx = useContext(PlaybackContext);
  if (!ctx) {
    throw new Error('usePlayback must be used inside PlaybackProvider');
  }
  return ctx;
}
