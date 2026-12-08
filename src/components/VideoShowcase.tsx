import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Volume2, VolumeX, ArrowUpRight } from 'lucide-react';
import { BRAND, SHOWCASE_VIDEOS, type ShowcaseVideo } from '../data/brand';
import { PlaySolidIcon } from './BrandIcons';

export const VideoShowcase: React.FC = () => {
  const [activeId, setActiveId] = useState<ShowcaseVideo['id']>(
    SHOWCASE_VIDEOS[0].id
  );
  // On-demand playback: show lightweight poster until user taps play or selects a tab
  const [hasActivated, setHasActivated] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [hasError, setHasError] = useState<Record<string, boolean>>({});

  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const activeVideo =
    SHOWCASE_VIDEOS.find((v) => v.id === activeId) ?? SHOWCASE_VIDEOS[0];

  const resetProgressBar = useCallback(() => {
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = 'scaleX(0)';
    }
  }, []);

  // Explicitly release media buffers to keep Safari iOS & Android Chrome memory lean
  const releaseVideoMemory = useCallback((video: HTMLVideoElement | null) => {
    if (!video) return;
    try {
      video.pause();
      video.removeAttribute('src');
      video.load();
    } catch {
      // Ignore cleanup errors on already-detached elements
    }
  }, []);

  // Auto-pause when video scrolls out of viewport
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (!entry.isIntersecting && videoRef.current && !videoRef.current.paused) {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(stageEl);
    return () => observer.disconnect();
  }, []);

  // Auto-pause when browser tab is hidden or app goes to background on mobile
  useEffect(() => {
    const pauseIfActive = () => {
      if (videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        pauseIfActive();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', pauseIfActive);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', pauseIfActive);
    };
  }, []);

  // Load & play active video only after user activates it; release buffer on change/unmount
  useEffect(() => {
    if (!hasActivated) return;
    const video = videoRef.current;
    if (!video) return;

    resetProgressBar();
    video.muted = isMuted;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }

    return () => {
      releaseVideoMemory(video);
    };
  }, [activeVideo.src, hasActivated, resetProgressBar, releaseVideoMemory]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handleSelectTab = (id: ShowcaseVideo['id']) => {
    if (id === activeId) {
      if (!hasActivated) {
        setHasActivated(true);
      } else {
        handleTogglePlay();
      }
      return;
    }

    releaseVideoMemory(videoRef.current);
    resetProgressBar();
    setIsPlaying(false);
    setActiveId(id);
    setHasActivated(true);
  };

  const handleActivateAndPlay = () => {
    setHasActivated(true);
  };

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) {
      setHasActivated(true);
      return;
    }
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  // Direct DOM transform update — zero React re-renders during playback
  const handleTimeUpdate = () => {
    const video = videoRef.current;
    const bar = progressBarRef.current;
    if (!video || !bar || !video.duration || Number.isNaN(video.duration)) return;
    const ratio = Math.min(1, Math.max(0, video.currentTime / video.duration));
    bar.style.transform = `scaleX(${ratio})`;
  };

  const handleVideoError = () => {
    setHasError((prev) => ({ ...prev, [activeVideo.id]: true }));
    setIsPlaying(false);
  };

  const videoFailed = Boolean(hasError[activeVideo.id]);

  return (
    <div
      id="destaques"
      ref={stageRef}
      className="mx-auto flex w-full max-w-[340px] scroll-mt-24 flex-col gap-3 lg:max-w-[360px]"
    >
      {/* Clean player/story-style selector: Play icon + duration only */}
      <div
        role="tablist"
        aria-label="Vídeos em destaque da Carango Hamburgueria"
        className="grid grid-cols-2 gap-1.5 rounded-xl border border-cream/10 bg-charcoal p-1.5"
      >
        {SHOWCASE_VIDEOS.map((video) => {
          const isSelected = video.id === activeVideo.id;
          return (
            <button
              key={video.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`showcase-panel-${video.id}`}
              aria-label={`Assistir vídeo ${video.tabLabel} — ${video.title} (${video.durationLabel})`}
              id={`showcase-tab-${video.id}`}
              onClick={() => handleSelectTab(video.id)}
              className={`flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 text-sm font-bold transition-all duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] ${
                isSelected
                  ? 'bg-amber-brand text-obsidian shadow-sm shadow-amber-brand/25'
                  : 'text-sand hover:bg-charcoal-light hover:text-cream'
              }`}
            >
              <PlaySolidIcon className="h-3.5 w-3.5 shrink-0" />
              <span className="tabular-nums tracking-tight">
                {video.durationLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Fixed 9:16 portrait stage matching native 720x1280 video ratio (zero CLS, zero text overlay) */}
      <div
        id={`showcase-panel-${activeVideo.id}`}
        role="tabpanel"
        aria-labelledby={`showcase-tab-${activeVideo.id}`}
        className="relative overflow-hidden rounded-2xl border border-cream/10 bg-obsidian"
      >
        <div className="relative aspect-[9/16] max-h-[520px] w-full bg-obsidian">
          {videoFailed ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-charcoal-light px-6 text-center">
              <p className="font-display text-base font-bold text-cream">
                {activeVideo.title}
              </p>
              <a
                href={BRAND.menuUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-amber-brand px-4 text-xs font-bold text-obsidian"
              >
                Ver no Cardápio
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          ) : !hasActivated ? (
            /* Lightweight static poster until user taps play — 0 bytes of video decoded on load */
            <button
              type="button"
              onClick={handleActivateAndPlay}
              aria-label={`Reproduzir vídeo: ${activeVideo.title} (${activeVideo.durationLabel})`}
              className="group relative block h-full w-full cursor-pointer text-left focus-visible:outline-none"
            >
              <img
                src={activeVideo.poster}
                alt={activeVideo.title}
                width={640}
                height={1138}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center bg-obsidian/20 transition-colors duration-200 group-hover:bg-obsidian/10"
              >
                <span className="flex h-15 w-15 items-center justify-center rounded-full bg-amber-brand text-obsidian shadow-lg shadow-obsidian/60 transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
                  <PlaySolidIcon className="h-6 w-6 translate-x-[1.5px]" />
                </span>
              </span>
            </button>
          ) : (
            <>
              <video
                key={activeVideo.src}
                ref={videoRef}
                src={activeVideo.src}
                poster={activeVideo.poster}
                loop
                muted={isMuted}
                playsInline
                preload="metadata"
                onClick={handleTogglePlay}
                onTimeUpdate={handleTimeUpdate}
                onPause={() => setIsPlaying(false)}
                onPlay={() => setIsPlaying(true)}
                onError={handleVideoError}
                className="h-full w-full cursor-pointer object-cover"
                aria-label={activeVideo.title}
              />

              {/* Centered play affordance only when paused */}
              {!isPlaying && (
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label="Retomar reprodução do vídeo"
                  className="absolute inset-0 flex items-center justify-center bg-obsidian/25"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-brand text-obsidian shadow-lg shadow-obsidian/60 active:scale-95">
                    <PlaySolidIcon className="h-6 w-6 translate-x-[1.5px]" />
                  </span>
                </button>
              )}

              {/* Accessible 44x44 mobile-friendly controls (solid dark, no heavy backdrop-blur over video) */}
              <div className="absolute top-3 right-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={isPlaying ? 'Pausar vídeo' : 'Reproduzir vídeo'}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-cream/15 bg-obsidian/85 text-cream transition-transform duration-150 active:scale-95"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <PlaySolidIcon className="h-4 w-4 translate-x-[1px]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleToggleMute}
                  aria-label={isMuted ? 'Ativar som' : 'Silenciar vídeo'}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-cream/15 bg-obsidian/85 text-cream transition-transform duration-150 active:scale-95"
                >
                  {isMuted ? (
                    <VolumeX className="h-4 w-4" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Ultra-thin 2.5px playback progress bar at bottom edge (GPU transform only) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-obsidian/50"
              >
                <div
                  ref={progressBarRef}
                  className="h-full origin-left bg-amber-brand"
                  style={{ transform: 'scaleX(0)' }}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
