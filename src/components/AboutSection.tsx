import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { profileData } from '../data/profile';
import { EditorialImage } from './EditorialImage';

const ease = [0.22, 1, 0.36, 1] as const;

// Componente: línea animada decorativa
function AnimatedLine({ delay = 0 }: { delay?: number }) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, delay, ease }}
      style={{ originX: 0 }}
      className="block h-px w-10 bg-beige"
    />
  );
}

export function AboutSection() {
  const { about } = profileData;
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <section
      id="sobre-mi"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-t border-beige/60 py-20 sm:py-28 lg:py-36"
    >
      {/* Blob parallax de fondo */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgY }}
        className="pointer-events-none absolute -left-40 top-10 h-[700px] w-[700px] rounded-full bg-champagne/60 blur-[130px]"
      />

      <div className="editorial-container relative">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Composición Fotográfica Editorial Asimétrica */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.85, ease }}
            className="order-2 lg:order-1 lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[460px] pb-14 sm:pb-24 lg:mx-0 lg:max-w-none">
              {/* Foto principal — ocupa toda la columna */}
              <div className="w-full border border-beige/70 bg-champagne/40 p-2.5 shadow-editorialSoft sm:p-3">
                <EditorialImage
                  asset={about.portraitImage}
                  aspectClassName="aspect-[4/5]"
                />
              </div>

              {/* Segunda fotografía — desplazada ABAJO y a la DERECHA, sin cubrir el sujeto */}
              <div className="absolute -bottom-2 right-2 w-[48%] border border-beige bg-pearl p-2 shadow-editorial sm:-bottom-4 sm:right-0 sm:p-2.5">
                <EditorialImage
                  asset={about.lifestyleImage}
                  aspectClassName="aspect-[4/3]"
                  showPlaceholderBadge={false}
                />
                <p className="mt-1.5 px-0.5 font-serif text-[10px] italic text-taupe-muted">
                  Lifestyle · Belleza · Viajes
                </p>
              </div>
            </div>
          </motion.div>

          {/* Columna de Narrativa Personal */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.85, delay: 0.12, ease }}
            className="order-1 lg:order-2 lg:col-span-7 lg:pl-6"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="editorial-eyebrow">{about.eyebrow}</span>
              <AnimatedLine delay={0.3} />
            </div>

            <h2
              id="about-heading"
              className="font-serif text-4xl font-normal leading-[1.1] text-taupe sm:text-5xl lg:text-[54px]"
            >
              {about.title}
            </h2>

            <p className="mt-8 font-serif text-2xl italic text-taupe sm:text-[28px]">
              {about.greeting}
            </p>

            <div className="mt-6 max-w-[60ch] space-y-5 font-sans text-base font-light leading-[1.8] text-taupe/90 sm:text-[17px]">
              {about.paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.5, delay: index * 0.07, ease }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Cita de cierre editorial */}
            <motion.blockquote
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.2, ease }}
              className="mt-9 border-l-2 border-beige bg-champagne/45 py-4 pl-6 pr-5 sm:mt-10 sm:py-5 sm:pl-7"
            >
              <p className="font-serif text-xl font-normal italic leading-relaxed text-taupe sm:text-2xl">
                {about.closingStatement}
              </p>
            </motion.blockquote>
          </motion.div>
        </div>

        {/* Galería de retratos adicionales de Mariana */}
        {about.galleryImages && about.galleryImages.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.75, delay: 0.1, ease }}
            className="mt-16 sm:mt-20"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="editorial-eyebrow">Mi esencia en imágenes</span>
              <AnimatedLine delay={0.2} />
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
              {about.galleryImages.map((img, idx) => (
                <motion.div
                  key={img.src}
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.1,
                    ease,
                  }}
                  whileHover={{ y: -4 }}
                  className={`group overflow-hidden border border-beige/70 bg-pearl p-2 shadow-editorialSoft transition-shadow duration-500 hover:shadow-editorial ${
                    idx === 2 ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-champagne/40">
                    <img
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                    />
                    {/* Shimmer on hover */}
                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-pearl/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
