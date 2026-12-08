import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX, ArrowUpRight } from 'lucide-react';
import { BRAND, SHOWCASE_VIDEOS, type ShowcaseVideo } from '../data/brand';
import { useScrollReveal } from '../hooks/useBrandStatus';
import { PlaySolidIcon } from './BrandIcons';

export const VideoShowcase: React.FC = () => {
  const [activeId, setActiveId] = useState<ShowcaseVideo['id']>(
    SHOWCASE_VIDEOS[0].id
  );
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [hasError, setHasError] = useState<Record<string, boolean>>({});
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const showcaseReveal = useScrollReveal<HTMLDivElement>(50);

  const activeVideo =
    SHOWCASE_VIDEOS.find((v) => v.id === activeId) ?? SHOWCASE_VIDEOS[0];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    setProgress(0);
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    video.muted = isMuted;

    if (prefersReducedMotion) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [activeVideo.src]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
  }, [isMuted]);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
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

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration || Number.isNaN(video.duration)) return;
    setProgress(Math.min(1, Math.max(0, video.currentTime / video.duration)));
  };

  const handleVideoError = () => {
    setHasError((prev) => ({ ...prev, [activeVideo.id]: true }));
    setIsPlaying(false);
  };

  const videoFailed = Boolean(hasError[activeVideo.id]);

  return (
    <div
      id="destaques"
      ref={showcaseReveal.ref}
      className={`reveal-item scroll-mt-24 flex flex-col gap-3.5 ${
        showcaseReveal.isVisible ? 'is-visible' : ''
      }`}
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
              onClick={() => setActiveId(video.id)}
              className={`flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 text-sm font-bold transition-all duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] ${
                isSelected
                  ? 'bg-amber-brand text-obsidian shadow-sm shadow-amber-brand/25'
                  : 'text-sand hover:-translate-y-0.5 hover:bg-charcoal-light hover:text-cream'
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

      {/* Video stage */}
      <div
        id={`showcase-panel-${activeVideo.id}`}
        role="tabpanel"
        aria-labelledby={`showcase-tab-${activeVideo.id}`}
        className="relative overflow-hidden rounded-2xl border border-cream/10 bg-charcoal"
      >
        <div className="relative aspect-[4/5] w-full max-h-[480px] bg-obsidian sm:aspect-[16/11] lg:aspect-[4/5]">
          {!videoFailed ? (
            <video
              key={activeVideo.src}
              ref={videoRef}
              src={activeVideo.src}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              preload="metadata"
              onTimeUpdate={handleTimeUpdate}
              onError={handleVideoError}
              className="h-full w-full object-cover"
              aria-label={activeVideo.title}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-charcoal-light px-6 text-center">
              <p className="font-display text-base font-bold text-cream">
                {activeVideo.title}
              </p>
              <a
                href={BRAND.menuUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-amber-brand px-4 text-xs font-bold text-obsidian"
              >
                Ver no Cardápio
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          )}

          {/* Subtle bottom scrim keeping the video clear */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-obsidian/90 via-obsidian/45 to-transparent"
          />

          {/* Compact top-right video controls */}
          {!videoFailed && (
            <div className="absolute top-3 right-3 flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? 'Pausar vídeo' : 'Reproduzir vídeo'}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-cream/15 bg-obsidian/70 text-cream backdrop-blur-sm transition-colors hover:bg-obsidian"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5 translate-x-[1px]" />
                )}
              </button>
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? 'Ativar som' : 'Silenciar vídeo'}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-cream/15 bg-obsidian/70 text-cream backdrop-blur-sm transition-colors hover:bg-obsidian"
              >
                {isMuted ? (
                  <VolumeX className="h-3.5 w-3.5" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          )}

          {/* Compact, summarized bottom caption */}
          <div className="absolute inset-x-0 bottom-0 px-3.5 pt-6 pb-3 sm:px-4 sm:pb-3.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display truncate text-sm font-bold text-cream sm:text-base">
                {activeVideo.title}
              </h2>
              <span className="shrink-0 tabular-nums text-[11px] font-semibold text-amber-brand">
                {activeVideo.durationLabel}
              </span>
            </div>

            <p className="mt-0.5 truncate text-[11px] font-medium text-cream/75 sm:text-xs">
              {activeVideo.highlights.join(' · ')}
            </p>

            {/* Slim playback progress track */}
            {!videoFailed && (
              <div
                aria-hidden="true"
                className="mt-2 h-0.5 w-full overflow-hidden rounded-full bg-cream/20"
              >
                <div
                  className="h-full origin-left bg-amber-brand transition-transform duration-150 ease-linear"
                  style={{ transform: `scaleX(${progress})` }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
