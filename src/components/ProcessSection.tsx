import { motion } from 'framer-motion';
import { profileData } from '../data/profile';

export function ProcessSection() {
  const { process } = profileData;

  return (
    <section
      id="proceso"
      aria-labelledby="process-heading"
      className="relative py-20 sm:py-28 lg:py-36"
    >
      <div className="editorial-container">
        <div className="max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="editorial-eyebrow">{process.eyebrow}</span>
            <span aria-hidden="true" className="h-px w-10 bg-beige" />
          </div>
          <h2
            id="process-heading"
            className="font-serif text-4xl font-normal leading-[1.08] text-taupe sm:text-5xl lg:text-[56px]"
          >
            {process.title}
          </h2>
        </div>

        {/* Línea Editorial de 4 Pasos */}
        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-beige/80 pt-12 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:pt-14">
          {process.steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.6,
                delay: index * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-4">
                  <span className="font-serif text-5xl font-light italic leading-none text-beige transition-colors duration-300 group-hover:text-taupe sm:text-6xl">
                    {step.number}
                  </span>
                  <span aria-hidden="true" className="h-px flex-1 bg-beige/60" />
                </div>

                <h3 className="mt-6 font-serif text-2xl font-normal text-taupe sm:text-[28px]">
                  {step.title}
                </h3>

                <p className="mt-3 font-sans text-sm font-light leading-[1.75] text-taupe/85 sm:text-base">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

