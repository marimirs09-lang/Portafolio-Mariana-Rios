import { motion } from 'framer-motion';
import { profileData } from '../data/profile';
import { EditorialImage } from './EditorialImage';

export function WhyWorkWithMeSection() {
  const { whyWorkWithMe } = profileData;

  return (
    <section
      id="por-que-trabajar-conmigo"
      aria-labelledby="why-heading"
      className="relative border-y border-beige/80 bg-champagne/70 py-20 sm:py-28 lg:py-36"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Columna de Manifiesto */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="editorial-eyebrow">{whyWorkWithMe.eyebrow}</span>
              <span aria-hidden="true" className="h-px w-10 bg-beige" />
            </div>

            <h2
              id="why-heading"
              className="font-serif text-4xl font-normal leading-[1.08] text-taupe sm:text-5xl lg:text-[54px]"
            >
              {whyWorkWithMe.title}
            </h2>

            <div className="mt-8 max-w-[58ch] space-y-5 font-sans text-base font-light leading-[1.8] text-taupe/90 sm:text-[17px]">
              {whyWorkWithMe.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'font-serif text-2xl font-normal italic leading-snug text-taupe sm:text-[26px]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Columna Fotográfica de Acompañamiento */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-none"
          >
            <div className="border border-beige bg-pearl p-3 shadow-editorialSoft">
              <EditorialImage
                asset={whyWorkWithMe.editorialImage}
                aspectClassName="aspect-[4/5]"
              />
            </div>
          </motion.div>
        </div>

        {/* Los Cuatro Atributos Clave */}
        <div className="mt-16 border-t border-beige pt-12 sm:mt-20 sm:pt-14">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {whyWorkWithMe.attributes.map((attr, idx) => (
              <motion.div
                key={attr.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="border-l border-beige pl-5"
              >
                <span className="font-serif text-sm italic tracking-widest text-taupe-muted">
                  {attr.number}.
                </span>
                <h3 className="mt-2 font-serif text-2xl font-normal leading-snug text-taupe sm:text-[26px]">
                  {attr.title}
                </h3>
                <p className="mt-2.5 font-sans text-sm font-light leading-relaxed text-taupe/80">
                  {attr.caption}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

