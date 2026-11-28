import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, MessageCircle, Volume2, VolumeX } from 'lucide-react';
import { profileData } from '../data/profile';

const ease = [0.22, 1, 0.36, 1] as const;
const revealTransition = { duration: 0.8, ease };

export function HeroSection() {
  const { hero } = profileData;
  const isWhatsApp = hero.secondaryCta.href.startsWith('https://wa.me');
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [showVideo, setShowVideo] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const parallaxOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.25]);

  useEffect(() => {
    const timer = setTimeout(() => setShowVideo(true), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pb-16 pt-24 sm:pb-24 sm:pt-32 lg:min-h-[92vh] lg:flex lg:items-center lg:pb-24 lg:pt-28"
    >
      {/* ── Blobs de ambiente con movimiento continuo ── */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.09, 1], x: [0, 16, 0], y: [0, -10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-24 top-10 h-[520px] w-[520px] rounded-full bg-blush/45 blur-[90px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.12, 1], x: [0, -12, 0], y: [0, 12, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="pointer-events-none absolute -left-24 bottom-0 h-[460px] w-[460px] rounded-full bg-champagne/90 blur-[85px]"
      />

      <div className="editorial-container relative w-full">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">

          {/* ── Columna Tipográfica (compacta para que el visual sea protagonista) ── */}
          <div className="order-2 lg:order-1 lg:col-span-5">

            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...revealTransition, delay: 0.05 }}
              className="mb-4 flex flex-wrap items-center gap-2.5 sm:mb-5"
            >
              <span className="editorial-eyebrow">{hero.eyebrow}</span>
              <span aria-hidden="true" className="h-px w-8 bg-beige/80" />
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-taupe-muted">
                {hero.categories.join(' · ')}
              </span>
            </motion.div>

            {/* Heading — stagger palabra por palabra */}
            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="font-serif leading-[1.03] text-taupe"
            >
              {['Hola,', 'soy', 'Mariana', 'Rios.'].map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.14 + i * 0.08, ease }}
                  className={`mr-[0.2em] inline-block text-5xl sm:text-6xl lg:text-[58px] xl:text-[68px] ${
                    i === 2 || i === 3
                      ? 'font-light italic text-taupe-muted'
                      : 'font-normal'
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>

            {/* Descripción */}
            <div className="mt-5 overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.48, ease }}
                className="max-w-[46ch] font-sans text-base font-light leading-relaxed text-taupe/90 sm:text-[17px] sm:leading-[1.75]"
              >
                {hero.description}
              </motion.p>
            </div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...revealTransition, delay: 0.6 }}
              className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <a href={hero.primaryCta.href} className="btn-primary group">
                <span>{hero.primaryCta.label}</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  strokeWidth={1.5}
                />
              </a>
              <a
                href={hero.secondaryCta.href}
                target={isWhatsApp ? '_blank' : undefined}
                rel={isWhatsApp ? 'noopener noreferrer' : undefined}
                className="btn-secondary group"
              >
                {isWhatsApp && (
                  <MessageCircle
                    className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
                    strokeWidth={1.5}
                  />
                )}
                <span>{hero.secondaryCta.label}</span>
              </a>
            </motion.div>

            {/* Social proof strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.8 }}
              className="mt-8 flex flex-wrap items-center gap-4 border-t border-beige/60 pt-5 sm:gap-5"
            >
              <a
                href="https://www.instagram.com/marianamx_"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-sans text-xs tracking-[0.12em] text-taupe-muted transition-colors hover:text-taupe"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span>@marianamx_</span>
              </a>
              <span aria-hidden="true" className="h-3 w-px bg-beige" />
              <a
                href="https://www.tiktok.com/@marianamx_"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-sans text-xs tracking-[0.12em] text-taupe-muted transition-colors hover:text-taupe"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.78a8.18 8.18 0 004.77 1.52V6.86a4.83 4.83 0 01-1-.17z" />
                </svg>
                <span>@marianamx_</span>
              </a>
              <span aria-hidden="true" className="h-3 w-px bg-beige" />
              <span className="font-sans text-xs tracking-[0.12em] text-taupe-muted">
                México · UGC
              </span>
            </motion.div>
          </div>

          {/* ── Columna Visual Protagonista: Foto + Video en grande y parejos ── */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ ...revealTransition, delay: 0.15 }}
            style={{ y: parallaxY, opacity: parallaxOpacity }}
            className="order-1 mx-auto w-full max-w-[680px] lg:order-2 lg:col-span-7 lg:max-w-none"
          >
            {/* Marco editorial compuesto de gran formato */}
            <div className="relative">
              {/* Sombra de profundidad offset */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 -bottom-5 -right-3 border border-beige/60 bg-champagne/70 sm:-inset-3 sm:-bottom-6 sm:-right-5"
              />

              {/* Contenedor interior: Foto y Video lado a lado, misma altura, protagonismo total */}
              <div className="relative border border-beige/80 bg-pearl p-2.5 shadow-editorial sm:p-3.5">
                <div className="grid grid-cols-2 gap-2 sm:gap-3">

                  {/* Foto Principal — 50% del marco grande, altura completa */}
                  <div className="group relative overflow-hidden bg-champagne/40">
                    <div className="aspect-[9/14] w-full overflow-hidden sm:aspect-[9/13.5]">
                      <motion.img
                        src={hero.image.src}
                        alt={hero.image.alt}
                        width={hero.image.width}
                        height={hero.image.height}
                        loading="eager"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
                        initial={{ scale: 1.07 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 1.5, ease }}
                      />
                    </div>
                  </div>

                  {/* Video de Presentación — 50% del marco grande, misma altura exacta */}
                  <div className="group relative overflow-hidden bg-champagne/40">
                    <div className="relative aspect-[9/14] w-full overflow-hidden sm:aspect-[9/13.5]">
                      {/* Poster */}
                      <img
                        src="/images/hero/mariana-hero-video-poster.jpg"
                        alt="Vista previa del video de presentación de Mariana Rios UGC"
                        className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 ${
                          videoLoaded ? 'opacity-0' : 'opacity-100'
                        }`}
                      />
                      {showVideo && (
                        <video
                          ref={videoRef}
                          src="/videos/hero/mariana-hero-intro.mp4"
                          autoPlay
                          loop
                          muted={isMuted}
                          playsInline
                          onLoadedData={() => setVideoLoaded(true)}
                          className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 ${
                            videoLoaded ? 'opacity-100' : 'opacity-0'
                          }`}
                        />
                      )}

                      {/* Gradiente inferior sutil para legibilidad del botón */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-taupe-deep/35 to-transparent"
                      />

                      {/* Badge Live */}
                      <div className="absolute left-2.5 top-2.5 z-10 flex items-center gap-1.5 border border-beige/70 bg-pearl/90 px-2 py-1 backdrop-blur-sm sm:left-3 sm:top-3">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-taupe/60 opacity-75" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-taupe" />
                        </span>
                        <span className="font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-taupe">
                          Live
                        </span>
                      </div>

                      {/* Botón Mute / Audio */}
                      <button
                        type="button"
                        onClick={() => {
                          const next = !isMuted;
                          setIsMuted(next);
                          if (videoRef.current) videoRef.current.muted = next;
                        }}
                        aria-label={isMuted ? 'Activar música del video' : 'Silenciar video'}
                        className="absolute bottom-2.5 right-2.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-beige/80 bg-pearl/92 px-2.5 py-1.5 text-taupe shadow-sm backdrop-blur-sm transition-all duration-300 hover:bg-taupe hover:text-pearl sm:bottom-3 sm:right-3"
                      >
                        {isMuted ? (
                          <>
                            <VolumeX className="h-3.5 w-3.5" strokeWidth={1.6} />
                            <span className="hidden font-sans text-[9px] font-medium uppercase tracking-[0.16em] sm:inline">
                              Audio
                            </span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                            <span className="hidden font-sans text-[9px] font-medium uppercase tracking-[0.16em] sm:inline">
                              Sonando
                            </span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Caption bar */}
                <div className="mt-2.5 flex items-center justify-between px-0.5 pb-0.5 sm:mt-3">
                  <span className="font-serif text-base italic text-taupe sm:text-lg">
                    Mariana Rios <span className="font-sans text-[10px] not-italic uppercase tracking-[0.22em] text-taupe-muted">UGC</span>
                  </span>
                  <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-taupe-muted">
                    Beauty · Travel · Lifestyle
                  </span>
                </div>
              </div>

              {/* Badge flotante "auténtico" con flotación suave continua */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: [0, -5, 0] }}
                transition={{
                  opacity: { delay: 0.85, duration: 0.5, ease },
                  scale: { delay: 0.85, duration: 0.5, ease },
                  y: { delay: 1.4, duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="absolute -left-2 bottom-16 z-20 border border-beige bg-pearl/95 px-3.5 py-2.5 shadow-editorialSoft backdrop-blur-sm sm:-left-6 sm:bottom-20 sm:px-4 sm:py-3"
              >
                <p className="font-sans text-[9px] font-medium uppercase tracking-[0.22em] text-taupe-muted">
                  Contenido
                </p>
                <p className="font-serif text-lg italic leading-none text-taupe sm:text-xl">
                  auténtico
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
