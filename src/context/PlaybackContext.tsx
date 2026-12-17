import { useState, type ReactNode } from 'react';
import type { MediaItem } from '../types/media';
import { PlaybackContext } from './playbackStore';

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
