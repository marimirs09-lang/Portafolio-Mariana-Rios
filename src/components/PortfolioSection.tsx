import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import {
  portfolioData,
  type PortfolioFilterCategory,
  type PortfolioVideoItem,
} from '../data/portfolio';
import { VideoModal } from './VideoModal';

const ease = [0.22, 1, 0.36, 1] as const;

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<PortfolioFilterCategory>('Todos');
  const [selectedVideo, setSelectedVideo] = useState<PortfolioVideoItem | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  // De-duplicate by ID and videoSrc, garantizando que cada video aparezca una sola vez
  const uniqueItems = useMemo(() => {
    const seenIds = new Set<string>();
    const seenSrcs = new Set<string>();
    return portfolioData.items.filter((item) => {
      if (seenIds.has(item.id) || seenSrcs.has(item.videoSrc)) return false;
      seenIds.add(item.id);
      seenSrcs.add(item.videoSrc);
      return true;
    });
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'Todos') return uniqueItems;
    return uniqueItems.filter((item) => item.category === activeCategory);
  }, [activeCategory, uniqueItems]);

  // Conteo por categoría
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    uniqueItems.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    counts['Todos'] = uniqueItems.length;
    return counts;
  }, [uniqueItems]);

  // Reiniciar carrusel al cambiar de filtro
  useEffect(() => {
    setActiveSlide(0);
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [activeCategory]);

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 16 : el.clientWidth * 0.78;
    if (step <= 0) return;
    const idx = Math.round(el.scrollLeft / step);
    setActiveSlide(Math.max(0, Math.min(idx, filteredItems.length - 1)));
  };

  const scrollCarouselBy = (direction: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 16 : 280;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  // ¿Está en Travel?
  const isTravel = activeCategory === 'Travel & Hospitality';

  return (
    <section
      id="portafolio"
      aria-labelledby="portfolio-heading"
      className="relative border-t border-beige/60 py-20 sm:py-28 lg:py-36"
    >
      {/* Blob decorativo de fondo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-20 h-[600px] w-[600px] rounded-full bg-blush/15 blur-[120px]"
      />

      <div className="editorial-container relative">
        {/* Encabezado Editorial */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="editorial-eyebrow">{portfolioData.eyebrow}</span>
              <span aria-hidden="true" className="h-px w-10 bg-beige" />
            </div>
            <h2
              id="portfolio-heading"
              className="font-serif text-4xl font-normal leading-[1.08] text-taupe sm:text-5xl lg:text-[56px]"
            >
              {portfolioData.title}
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <p className="max-w-[42ch] font-sans text-sm font-light leading-relaxed text-taupe-muted sm:text-base lg:text-right">
              {portfolioData.subtitle}
            </p>
            {/* Quick stats */}
            <div className="flex items-center gap-4 font-sans text-xs text-taupe-muted">
              <span className="tabular-nums">
                <strong className="font-medium text-taupe">{uniqueItems.length}</strong> videos
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-beige" />
              <span className="tabular-nums">
                <strong className="font-medium text-taupe">5</strong> categorías
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-beige" />
              <span>Formato 9:16</span>
            </div>
          </div>
        </motion.div>

        {/* Barra de Filtros */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.1, ease }}
          role="tablist"
          aria-label="Filtrar portafolio por categoría"
          className="no-scrollbar -mx-5 mt-10 flex items-center gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:mt-12 sm:flex-wrap sm:gap-2.5 sm:px-0"
        >
          {portfolioData.categories.map((category) => {
            const isActive = activeCategory === category;
            const count = categoryCounts[category] || 0;
            const isTravelTab = category === 'Travel & Hospitality';
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative shrink-0 min-h-[42px] px-4 py-2 font-sans text-xs uppercase tracking-[0.15em] transition-colors duration-300 ${
                  isActive
                    ? 'text-pearl'
                    : 'border border-beige/80 bg-pearl text-taupe/85 hover:border-taupe/50 hover:bg-champagne/55'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activePortfolioFilter"
                    transition={{ duration: 0.35, ease }}
                    className={`absolute inset-0 ${isTravelTab ? 'bg-taupe/80' : 'bg-taupe'}`}
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {isTravelTab && <span>✈</span>}
                  {category}
                  <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-pearl/20 px-1 text-[9px] tabular-nums">
                    {count}
                  </span>
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Aviso especial cuando se muestra Travel */}
        <AnimatePresence>
          {isTravel && (
            <motion.div
              key="travel-note"
              initial={{ opacity: 0, height: 0, y: -8 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease }}
              className="mt-5 overflow-hidden"
            >
              <div className="flex items-center gap-3 border border-beige/80 bg-champagne/50 px-5 py-3">
                <span className="text-base">✈️</span>
                <p className="font-sans text-xs font-light leading-relaxed text-taupe-muted">
                  <span className="font-medium text-taupe">Contenido extra · Travel & Hospitality</span>
                  {' '}— Narrativas de viaje que complementan el perfil de marca. ¡Ideal para campañas de turismo y hospitalidad!
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Controles rápidos de carrusel (solo móvil) */}
        {filteredItems.length > 1 && (
          <div className="mt-7 flex items-center justify-between md:hidden">
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-taupe-muted">
              Desliza para explorar ·{' '}
              <strong className="font-medium tabular-nums text-taupe">
                {activeSlide + 1} / {filteredItems.length}
              </strong>
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollCarouselBy(-1)}
                disabled={activeSlide === 0}
                aria-label="Video anterior en carrusel"
                className="flex h-9 w-9 items-center justify-center border border-beige bg-pearl text-taupe transition-colors hover:border-taupe disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => scrollCarouselBy(1)}
                disabled={activeSlide >= filteredItems.length - 1}
                aria-label="Siguiente video en carrusel"
                className="flex h-9 w-9 items-center justify-center border border-beige bg-pearl text-taupe transition-colors hover:border-taupe disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        )}

        {/* Galería Vertical 9:16: Carrusel horizontal en móvil (< md), Grid editorial en tablet/desktop */}
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className="no-scrollbar -mx-5 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 md:mx-0 md:mt-12 md:grid md:grid-cols-3 md:gap-7 md:overflow-visible md:px-0 md:pb-0 lg:mt-14 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(idx * 0.04, 0.28),
                  ease,
                }}
                className="group flex w-[74vw] max-w-[300px] shrink-0 snap-start flex-col md:w-auto md:max-w-none md:shrink"
              >
                <button
                  type="button"
                  onClick={() => setSelectedVideo(item)}
                  aria-label={`Abrir video: ${item.title} (${item.category})`}
                  className="relative block w-full overflow-hidden border border-beige/80 bg-champagne/50 p-1.5 text-left transition-all duration-500 ease-editorial hover:border-taupe/50 hover:shadow-editorial sm:p-2"
                >
                  <div className="relative aspect-[9/16] w-full overflow-hidden bg-champagne">
                    <img
                      src={item.posterSrc}
                      alt={`Portada: ${item.title}`}
                      width={720}
                      height={1280}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                    />

                    {/* Overlay hover */}
                    <div className="absolute inset-0 bg-taupe-deep/0 transition-colors duration-500 group-hover:bg-taupe-deep/18" />

                    {/* Shimmer sweep on hover */}
                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-pearl/10 to-transparent transition-transform duration-700 ease-in-out group-hover:translate-x-full" />

                    {/* Tags superiores */}
                    <div className="absolute left-2 right-2 top-2 flex items-center justify-between gap-2 sm:left-3 sm:right-3 sm:top-3">
                      <span className="border border-beige/70 bg-pearl/90 px-2 py-0.5 font-sans text-[9px] font-medium uppercase tracking-[0.15em] text-taupe backdrop-blur-sm sm:px-2.5 sm:py-1 sm:text-[10px]">
                        9:16
                      </span>
                      <span className="border border-beige/70 bg-pearl/90 px-2 py-0.5 font-sans text-[9px] tabular-nums tracking-wider text-taupe-muted backdrop-blur-sm sm:px-2.5 sm:py-1 sm:text-[10px]">
                        {item.duration}
                      </span>
                    </div>

                    {/* Play button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-beige/90 bg-pearl/92 text-taupe shadow-editorialSoft transition-all duration-500 ease-editorial group-hover:scale-110 group-hover:bg-taupe group-hover:text-pearl sm:h-14 sm:w-14">
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" strokeWidth={1.5} />
                      </span>
                    </div>
                  </div>
                </button>

                {/* Footer editorial */}
                <div className="mt-3 flex items-start justify-between gap-3 px-0.5">
                  <div>
                    <p className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-taupe-muted">
                      {item.category}
                    </p>
                    <h3 className="mt-1 font-serif text-lg font-normal leading-snug text-taupe sm:text-xl">
                      <button
                        type="button"
                        onClick={() => setSelectedVideo(item)}
                        className="text-left transition-colors hover:text-taupe-deep"
                      >
                        {item.title}
                      </button>
                    </h3>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Barra de progreso del carrusel en móvil */}
        {filteredItems.length > 1 && (
          <div className="mt-3 flex items-center gap-1.5 md:hidden" aria-hidden="true">
            {filteredItems.map((item, idx) => (
              <span
                key={item.id}
                className={`h-1 rounded-full transition-all duration-300 ${
                  idx === activeSlide ? 'flex-1 bg-taupe' : 'w-2 bg-beige'
                }`}
              />
            ))}
          </div>
        )}

        {/* Separador + nota Travel cuando estamos en "Todos" */}
        {activeCategory === 'Todos' && (categoryCounts['Travel & Hospitality'] || 0) > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-10 flex items-center gap-4 border-t border-beige/60 pt-6"
          >
            <span className="text-base">✈️</span>
            <p className="font-sans text-xs text-taupe-muted">
              Los últimos {categoryCounts['Travel & Hospitality']} videos corresponden a contenido extra de{' '}
              <span className="font-medium text-taupe">Travel & Hospitality</span> — ideales para
              campañas de turismo, hoteles y destinos.
            </p>
          </motion.div>
        )}

        {/* CTA después del portafolio */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease }}
          className="mt-14 flex flex-col items-center justify-center gap-4 border-t border-beige/60 pt-10 text-center sm:mt-16 sm:flex-row"
        >
          <p className="font-serif text-2xl italic text-taupe sm:text-[26px]">
            ¿Te gustó lo que viste?
          </p>
          <a
            href="https://wa.me/5215559176533?text=Hola%20Mariana%2C%20vi%20tu%20portafolio%20UGC%20y%20me%20gustar%C3%ADa%20cotizar%20una%20colaboraci%C3%B3n%20%E2%9C%A8"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <span>Hablemos de tu proyecto</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </a>
        </motion.div>
      </div>

      {/* Modal Visor */}
      <VideoModal
        item={selectedVideo}
        items={filteredItems}
        onClose={() => setSelectedVideo(null)}
        onSelect={(next) => setSelectedVideo(next)}
      />
    </section>
  );
}
