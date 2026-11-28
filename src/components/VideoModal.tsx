import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { PortfolioVideoItem } from '../data/portfolio';

interface VideoModalProps {
  item: PortfolioVideoItem | null;
  items: PortfolioVideoItem[];
  onClose: () => void;
  onSelect: (item: PortfolioVideoItem) => void;
}

function parseDurationToSeconds(durationText: string): number {
  const parts = durationText.split(':').map((n) => Number(n));
  if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
    return Math.max(1, parts[0] * 60 + parts[1]);
  }
  return 28;
}

function formatSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function VideoModal({ item, items, onClose, onSelect }: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(28);
  const [mediaMissingFallback, setMediaMissingFallback] = useState(false);

  const useSimulatedPreview = Boolean(item?.isPlaceholder || mediaMissingFallback);

  const currentIndex = useMemo(() => {
    if (!item) return -1;
    return items.findIndex((entry) => entry.id === item.id);
  }, [item, items]);

  const hasMultiple = items.length > 1;

  const handlePrev = useCallback(() => {
    if (!hasMultiple || currentIndex < 0) return;
    const prevIdx = (currentIndex - 1 + items.length) % items.length;
    onSelect(items[prevIdx]);
  }, [currentIndex, hasMultiple, items, onSelect]);

  const handleNext = useCallback(() => {
    if (!hasMultiple || currentIndex < 0) return;
    const nextIdx = (currentIndex + 1) % items.length;
    onSelect(items[nextIdx]);
  }, [currentIndex, hasMultiple, items, onSelect]);

  const togglePlay = useCallback(() => {
    if (useSimulatedPreview) {
      setCurrentTime((prevTime) => {
        if (prevTime >= duration) {
          setIsPlaying(true);
          return 0;
        }
        setIsPlaying((prevPlaying) => !prevPlaying);
        return prevTime;
      });
      return;
    }

    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      el.pause();
      setIsPlaying(false);
    }
  }, [useSimulatedPreview, duration]);

  // Reiniciar estado al cambiar de pieza
  useEffect(() => {
    if (!item) return;
    const targetDuration = parseDurationToSeconds(item.duration);
    setDuration(targetDuration);
    setCurrentTime(0);
    setIsPlaying(true);
    setMediaMissingFallback(false);
  }, [item]);

  // Bloquear scroll del body y atajos de teclado
  useEffect(() => {
    if (!item) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        handlePrev();
      } else if (event.key === 'ArrowRight') {
        handleNext();
      } else if (event.key === ' ' && document.activeElement?.tagName !== 'BUTTON') {
        event.preventDefault();
        togglePlay();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, handlePrev, handleNext, onClose, togglePlay]);

  // Temporizador para previsualización interactiva cuando aún es placeholder
  useEffect(() => {
    if (!item || !useSimulatedPreview || !isPlaying) return;
    const interval = window.setInterval(() => {
      setCurrentTime((prev) => {
        if (prev + 0.1 >= duration) {
          setIsPlaying(false);
          return duration;
        }
        return prev + 0.1;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [item, useSimulatedPreview, isPlaying, duration]);

  // Sincronización con elemento <video> real cuando isPlaceholder === false
  useEffect(() => {
    if (!item || useSimulatedPreview || !videoRef.current) return;
    const el = videoRef.current;
    el.muted = isMuted;
    if (isPlaying) {
      el.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      el.pause();
    }
  }, [item, useSimulatedPreview, isPlaying, isMuted]);

  const handleRestart = () => {
    if (useSimulatedPreview) {
      setCurrentTime(0);
      setIsPlaying(true);
      return;
    }
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const handleScrub = (nextValue: number) => {
    setCurrentTime(nextValue);
    if (!useSimulatedPreview && videoRef.current) {
      videoRef.current.currentTime = nextValue;
    }
  };

  const handleFullscreen = () => {
    const target = videoRef.current ?? stageRef.current;
    if (!target) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (target.requestFullscreen) {
      target.requestFullscreen().catch(() => {});
    }
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-taupe-deep/80 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[94vh] w-full max-w-[920px] flex-col overflow-hidden border border-beige/70 bg-pearl shadow-modal md:flex-row"
          >
            {/* Botón Cerrar */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar visor de video"
              className="absolute right-3 top-3 z-30 inline-flex h-10 w-10 items-center justify-center border border-beige/80 bg-pearl/90 text-taupe backdrop-blur-sm transition-colors hover:bg-champagne"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>

            {/* Escenario Vertical 9:16 */}
            <div className="relative flex items-center justify-center bg-taupe-deep/95 px-4 py-4 md:w-[48%] md:px-6 md:py-6">
              <div
                ref={stageRef}
                className="relative aspect-[9/16] max-h-[66vh] w-auto overflow-hidden border border-beige/30 bg-champagne shadow-editorial md:max-h-[78vh] md:w-full"
              >
                {!useSimulatedPreview ? (
                  <video
                    ref={videoRef}
                    src={item.videoSrc}
                    poster={item.posterSrc}
                    playsInline
                    muted={isMuted}
                    onClick={togglePlay}
                    onLoadedMetadata={(e) => {
                      if (e.currentTarget.duration && Number.isFinite(e.currentTarget.duration)) {
                        setDuration(e.currentTarget.duration);
                      }
                    }}
                    onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                    onEnded={() => setIsPlaying(false)}
                    onError={() => setMediaMissingFallback(true)}
                    className="h-full w-full cursor-pointer object-cover"
                  />
                ) : (
                  <div
                    onClick={togglePlay}
                    role="button"
                    tabIndex={0}
                    aria-label={isPlaying ? 'Pausar previsualización' : 'Reproducir previsualización'}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        togglePlay();
                      }
                    }}
                    className="relative h-full w-full cursor-pointer overflow-hidden select-none"
                  >
                    <img
                      src={item.posterSrc}
                      alt={item.title}
                      className={`h-full w-full object-cover transition-transform duration-1000 ease-out ${
                        isPlaying ? 'scale-[1.04]' : 'scale-100'
                      }`}
                    />
                    <div className="pointer-events-none absolute left-3 right-3 top-3 border border-beige/80 bg-pearl/92 px-3 py-2 backdrop-blur-sm">
                      <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-taupe">
                        Placeholder de video 9:16
                      </p>
                      <p className="mt-0.5 truncate font-sans text-[10px] text-taupe-muted">
                        Archivo destino: public{item.videoSrc}
                      </p>
                    </div>
                  </div>
                )}

                {/* Indicador central cuando está en pausa */}
                {!isPlaying && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label="Reproducir video"
                    className="absolute inset-0 flex items-center justify-center bg-taupe-deep/20 transition-opacity"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-pearl/80 bg-pearl/92 text-taupe shadow-editorial">
                      <Play className="ml-0.5 h-5 w-5 fill-taupe" strokeWidth={1.5} />
                    </span>
                  </button>
                )}

                {/* Barra de Controles de Reproducción */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-taupe-deep/90 via-taupe-deep/60 to-transparent px-3.5 pb-3.5 pt-9 text-pearl">
                  {/* Línea de tiempo interactiva */}
                  <div className="mb-2.5 flex items-center gap-2">
                    <label htmlFor="video-scrubber" className="sr-only">
                      Progreso del video
                    </label>
                    <input
                      id="video-scrubber"
                      type="range"
                      min={0}
                      max={duration}
                      step={0.1}
                      value={currentTime}
                      onChange={(e) => handleScrub(Number(e.target.value))}
                      style={{
                        background: `linear-gradient(to right, #FAF9F6 ${progressPercent}%, rgba(250,249,246,0.3) ${progressPercent}%)`,
                      }}
                      className="h-1 w-full cursor-pointer appearance-none rounded-none accent-pearl"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-pearl/15 text-pearl transition-colors hover:bg-pearl/30"
                      >
                        {isPlaying ? (
                          <Pause className="h-3.5 w-3.5" strokeWidth={1.8} />
                        ) : (
                          <Play className="ml-0.5 h-3.5 w-3.5" strokeWidth={1.8} />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleRestart}
                        aria-label="Reiniciar video"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-pearl/10 text-pearl transition-colors hover:bg-pearl/25"
                      >
                        <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsMuted((prev) => !prev)}
                        aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-pearl/10 text-pearl transition-colors hover:bg-pearl/25"
                      >
                        {isMuted ? (
                          <VolumeX className="h-3.5 w-3.5" strokeWidth={1.6} />
                        ) : (
                          <Volume2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                        )}
                      </button>

                      <span className="ml-1 font-sans text-[11px] tabular-nums tracking-wider text-pearl/90">
                        {formatSeconds(currentTime)} / {formatSeconds(duration)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleFullscreen}
                      aria-label="Pantalla completa"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-pearl/10 text-pearl transition-colors hover:bg-pearl/25"
                    >
                      <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Panel Editorial de Información */}
            <div className="flex flex-1 flex-col justify-between overflow-y-auto p-6 sm:p-8 md:w-[52%] md:p-10">
              <div>
                <div className="flex items-center gap-3 pr-10">
                  <span className="editorial-eyebrow">{item.category}</span>
                  <span aria-hidden="true" className="h-px w-6 bg-beige" />
                  <span className="font-sans text-[11px] text-taupe-muted">{item.duration}</span>
                </div>

                <h3
                  id="video-modal-title"
                  className="mt-4 font-serif text-3xl font-normal leading-tight text-taupe sm:text-4xl"
                >
                  {item.title}
                </h3>

                <p className="mt-4 font-sans text-sm font-light leading-relaxed text-taupe/85 sm:text-base">
                  {item.concept}
                </p>

                <div className="mt-6 border-t border-beige/70 pt-5">
                  <dl className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <dt className="font-sans uppercase tracking-[0.18em] text-taupe-muted">
                        Formato
                      </dt>
                      <dd className="mt-1 font-sans font-medium text-taupe">{item.format}</dd>
                    </div>
                    <div>
                      <dt className="font-sans uppercase tracking-[0.18em] text-taupe-muted">
                        Creadora
                      </dt>
                      <dd className="mt-1 font-sans font-medium text-taupe">Mariana UGC</dd>
                    </div>
                  </dl>
                </div>

                {useSimulatedPreview && (
                  <div className="mt-6 border border-beige/80 bg-champagne/55 p-4">
                    <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-taupe">
                      Espacio listo para video real
                    </p>
                    <p className="mt-1.5 font-sans text-xs font-light leading-relaxed text-taupe-muted">
                      Para mostrar tu video definitivo, guarda el archivo vertical 9:16 en{' '}
                      <code className="bg-pearl px-1.5 py-0.5 text-[11px] text-taupe">
                        public{item.videoSrc}
                      </code>{' '}
                      y actualiza <code className="text-[11px] text-taupe">isPlaceholder: false</code>{' '}
                      en <code className="text-[11px] text-taupe">src/data/portfolio.ts</code>.
                    </p>
                  </div>
                )}
              </div>

              {/* Navegación entre videos y CTA comercial */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-beige/70 pt-5">
                {hasMultiple ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Video anterior"
                      className="inline-flex h-10 w-10 items-center justify-center border border-beige text-taupe transition-colors hover:border-taupe hover:bg-champagne/60"
                    >
                      <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Video siguiente"
                      className="inline-flex h-10 w-10 items-center justify-center border border-beige text-taupe transition-colors hover:border-taupe hover:bg-champagne/60"
                    >
                      <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                    <span className="ml-2 font-sans text-xs text-taupe-muted">
                      {currentIndex + 1} / {items.length}
                    </span>
                  </div>
                ) : (
                  <span />
                )}

                <a
                  href="#contacto"
                  onClick={onClose}
                  className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-taupe underline decoration-beige underline-offset-4 transition-colors hover:decoration-taupe"
                >
                  Cotizar proyecto similar
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
