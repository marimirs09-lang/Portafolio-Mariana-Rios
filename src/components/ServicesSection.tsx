import { motion } from 'framer-motion';
import {
  Compass,
  Film,
  MessageCircle,
  Mic,
  PackageOpen,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { servicesData, type ServiceIconName } from '../data/services';

const iconMap: Record<ServiceIconName, LucideIcon> = {
  film: Film,
  messageHeart: MessageCircle,
  packageOpen: PackageOpen,
  compass: Compass,
  mic: Mic,
  sparkles: Sparkles,
};

export function ServicesSection() {
  return (
    <section
      id="servicios"
      aria-labelledby="services-heading"
      className="relative border-t border-beige/60 py-20 sm:py-28 lg:py-36"
    >
      <div className="editorial-container">
        {/* Encabezado asimétrico */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="editorial-eyebrow">{servicesData.eyebrow}</span>
              <span aria-hidden="true" className="h-px w-10 bg-beige" />
            </div>
            <h2
              id="services-heading"
              className="font-serif text-4xl font-normal leading-[1.08] text-taupe sm:text-5xl lg:text-[56px]"
            >
              {servicesData.title}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="font-sans text-base font-light leading-relaxed text-taupe/85 sm:text-[17px]">
              {servicesData.description}
            </p>
          </div>
        </div>

        {/* Índice Editorial de Servicios (sin tarjetas genéricas encajonadas) */}
        <div className="mt-14 border-t border-beige/80 sm:mt-16">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {servicesData.items.map((service, index) => {
              const Icon = iconMap[service.icon];
              const isLeftColumn = index % 2 === 0;

              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{
                    duration: 0.6,
                    delay: (index % 2) * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group relative border-b border-beige/80 py-9 transition-colors duration-500 hover:bg-champagne/45 sm:py-11 ${
                    isLeftColumn ? 'md:border-r md:pr-10 lg:pr-14' : 'md:pl-10 lg:pl-14'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-serif text-2xl font-light italic text-taupe-soft transition-colors duration-300 group-hover:text-taupe">
                      {service.number}
                    </span>
                    <span className="inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.2em] text-taupe-muted">
                      <span>{service.formatTag}</span>
                      <Icon
                        className="h-4 w-4 text-taupe/70 transition-transform duration-500 ease-editorial group-hover:-translate-y-0.5 group-hover:text-taupe"
                        strokeWidth={1.3}
                      />
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-normal text-taupe sm:text-[30px]">
                    {service.title}
                  </h3>

                  <p className="mt-3 max-w-[46ch] font-sans text-sm font-light leading-[1.75] text-taupe/85 sm:text-base">
                    {service.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

