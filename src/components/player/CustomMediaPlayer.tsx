import { useEffect, useRef, useState } from 'react';
import {
  Eye,
  EyeOff,
  Maximize2,
  Minimize2,
  Pause,
  PictureInPicture2,
  Play,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { MediaItem } from '../../types/media';
import { formatDuration } from '../../utils/formatters';
import { PlayerScrubBar } from './PlayerScrubBar';

interface CustomMediaPlayerProps {
  media: MediaItem;
  initialTime?: number;
  focusMode: boolean;
  onToggleFocusMode: () => void;
  onTimeChange: (seconds: number) => void;
}

const SPEEDS = [0.75, 1, 1.25, 1.5, 2];

export function CustomMediaPlayer({
  media,
  initialTime = 0,
  focusMode,
  onToggleFocusMode,
  onTimeChange,
}: CustomMediaPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(initialTime);
  const [duration, setDuration] = useState(media.durationSeconds);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = initialTime;
    setCurrentTime(initialTime);
  }, [media.id, initialTime]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  const seekTo = (seconds: number) => {
    const video = videoRef.current;
    if (!video) return;
    const clamped = Math.max(0, Math.min(duration, seconds));
    video.currentTime = clamped;
    setCurrentTime(clamped);
    onTimeChange(clamped);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const cycleSpeed = () => {
    const video = videoRef.current;
    if (!video) return;
    const next = SPEEDS[(SPEEDS.indexOf(playbackRate) + 1) % SPEEDS.length];
    video.playbackRate = next;
    setPlaybackRate(next);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      void containerRef.current?.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      void document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  };

  const togglePiP = async () => {
    const video = videoRef.current;
    if (!video || !document.pictureInPictureEnabled) return;
    if (document.pictureInPictureElement) {
      await document.exitPictureInPicture();
    } else {
      await video.requestPictureInPicture();
    }
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA') return;

      switch (event.key.toLowerCase()) {
        case ' ':
        case 'k':
          event.preventDefault();
          togglePlay();
          break;
        case 'j':
          seekTo(currentTime - 10);
          break;
        case 'l':
          seekTo(currentTime + 10);
          break;
        case 'm':
          toggleMute();
          break;
        case 'f':
          toggleFullscreen();
          break;
        case 'c':
          onToggleFocusMode();
          break;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div
      ref={containerRef}
      className={`rounded-2xl overflow-hidden bg-black kino-hairline ${
        focusMode ? 'focus-active-stage' : ''
      }`}
    >
      <div className="relative aspect-video bg-black">
        <video
          ref={videoRef}
          src={media.streamUrl}
          poster={media.thumbnailUrl}
          playsInline
          onClick={togglePlay}
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d) && d > 0) setDuration(d);
          }}
          onTimeUpdate={(e) => {
            const t = e.currentTarget.currentTime;
            setCurrentTime(t);
            onTimeChange(t);
          }}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="w-full h-full object-contain cursor-pointer"
        />

        {!playing && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label="Play video"
            className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-[#0A0A0C]/80 kino-hairline backdrop-blur-md flex items-center justify-center text-white hover:scale-105 transition-transform cursor-pointer"
          >
            <Play className="w-6 h-6 fill-current ml-0.5" />
          </button>
        )}
      </div>

      <div className="bg-[#131317] px-4 pt-2 pb-3 kino-hairline-t">
        <PlayerScrubBar currentTime={currentTime} duration={duration} onSeek={seekTo} />

        <div className="mt-1 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? 'Pause' : 'Play'}
              className="w-8 h-8 rounded-lg bg-white text-[#0A0A0C] flex items-center justify-center hover:bg-[#F4F4F6] cursor-pointer"
            >
              {playing ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
            </button>
            <button
              type="button"
              onClick={() => seekTo(currentTime - 10)}
              aria-label="Rewind 10 seconds"
              className="w-8 h-8 rounded-lg text-[#8A8A94] hover:text-white hover:bg-[#1A1A20] flex items-center justify-center cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => seekTo(currentTime + 10)}
              aria-label="Forward 10 seconds"
              className="w-8 h-8 rounded-lg text-[#8A8A94] hover:text-white hover:bg-[#1A1A20] flex items-center justify-center cursor-pointer"
            >
              <RotateCw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute' : 'Mute'}
              className="w-8 h-8 rounded-lg text-[#8A8A94] hover:text-white hover:bg-[#1A1A20] flex items-center justify-center cursor-pointer"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <span className="font-mono-meta text-xs text-[#8A8A94] ml-1">
              <span className="text-[#F4F4F6]">{formatDuration(currentTime)}</span> /{' '}
              {formatDuration(duration)}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={cycleSpeed}
              aria-label="Playback speed"
              className="px-2.5 h-8 rounded-lg bg-[#1A1A20] kino-hairline font-mono-meta text-xs text-[#F4F4F6] hover:border-[#32323B] cursor-pointer"
            >
              {playbackRate}x
            </button>
            <button
              type="button"
              onClick={onToggleFocusMode}
              aria-label="Toggle focus mode"
              title="Focus Mode (C)"
              className={`px-2.5 h-8 rounded-lg kino-hairline inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer transition-colors ${
                focusMode
                  ? 'bg-[#E5A93C] text-[#0A0A0C] border-[#E5A93C]'
                  : 'bg-[#1A1A20] text-[#8A8A94] hover:text-white'
              }`}
            >
              {focusMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">Focus</span>
            </button>
            <button
              type="button"
              onClick={() => void togglePiP()}
              aria-label="Picture in picture"
              className="hidden sm:flex w-8 h-8 rounded-lg text-[#8A8A94] hover:text-white hover:bg-[#1A1A20] items-center justify-center cursor-pointer"
            >
              <PictureInPicture2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label="Toggle fullscreen"
              className="w-8 h-8 rounded-lg text-[#8A8A94] hover:text-white hover:bg-[#1A1A20] flex items-center justify-center cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
