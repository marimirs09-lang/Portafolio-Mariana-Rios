import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Mail } from 'lucide-react';
import { profileData } from '../data/profile';

const ease = [0.22, 1, 0.36, 1] as const;

/* SVG icons */
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.78a8.18 8.18 0 004.77 1.52V6.86a4.83 4.83 0 01-1-.17z" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const socialIconMap: Record<string, React.FC<{ className?: string }>> = {
  instagram: InstagramIcon,
  tiktok: TikTokIcon,
  whatsapp: WhatsAppIcon,
};

export function ContactSection() {
  const { contact } = profileData;
  const [copied, setCopied] = useState(false);

  const mailtoHref = `mailto:${contact.email}?subject=${encodeURIComponent(contact.emailSubject)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      window.location.href = mailtoHref;
    }
  };

  const activeSocials = [contact.whatsapp, contact.instagram, contact.tiktok].filter(
    (channel) => channel?.enabled,
  );

  return (
    <section
      id="contacto"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden"
    >
      {/* ── Bloque superior: fondo oscuro editorial ── */}
      <div className="relative bg-taupe-deep py-24 sm:py-32 lg:py-40">
        {/* Blobs sutiles en oscuro */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.1, 1], x: [0, 20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -right-20 top-0 h-[500px] w-[500px] rounded-full bg-blush/10 blur-[100px]"
        />
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.08, 1], x: [0, -16, 0], y: [0, 12, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
          className="pointer-events-none absolute -left-20 bottom-0 h-[400px] w-[400px] rounded-full bg-champagne/8 blur-[90px]"
        />

        <div className="editorial-container relative">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease }}
            className="mx-auto max-w-2xl text-center"
          >
            {/* Eyebrow */}
            <div className="mb-6 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-pearl/20" />
              <span className="font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-pearl/50">
                {contact.eyebrow}
              </span>
              <span className="h-px w-10 bg-pearl/20" />
            </div>

            {/* Título grande */}
            <h2
              id="contact-heading"
              className="font-serif text-4xl font-normal leading-[1.05] text-pearl sm:text-5xl lg:text-[64px]"
            >
              {contact.title}
            </h2>

            {/* Descripción */}
            <p className="mx-auto mt-7 max-w-[46ch] font-sans text-base font-light leading-relaxed text-pearl/65 sm:text-lg">
              {contact.description}
            </p>

            {/* Frase italic */}
            <p className="mt-5 font-serif text-xl italic text-pearl/50 sm:text-2xl">
              {contact.closing}
            </p>

            {/* CTA Principal WhatsApp */}
            {contact.whatsapp?.enabled && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15, ease }}
                className="mt-12"
              >
                <a
                  href={contact.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 border border-pearl bg-pearl px-8 py-4 font-sans text-sm font-medium uppercase tracking-[0.18em] text-taupe-deep transition-all duration-300 hover:bg-transparent hover:text-pearl"
                >
                  <WhatsAppIcon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                  <span>Escríbeme por WhatsApp</span>
                </a>
              </motion.div>
            )}

            {/* Correo */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25, ease }}
              className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
            >
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 border border-pearl/25 bg-pearl/8 px-5 py-3 font-sans text-xs font-medium uppercase tracking-[0.16em] text-pearl/70 backdrop-blur-sm transition-all duration-300 hover:border-pearl/50 hover:text-pearl"
              >
                <Mail className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>{contact.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copiar correo"
                className="inline-flex items-center gap-2 border border-pearl/25 bg-pearl/8 px-5 py-3 font-sans text-xs font-medium uppercase tracking-[0.16em] text-pearl/70 backdrop-blur-sm transition-all duration-300 hover:border-pearl/50 hover:text-pearl"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span>Copiado ✓</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Copiar correo</span>
                  </>
                )}
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ── Bloque inferior: redes sociales sobre fondo champagne ── */}
      {activeSocials.length > 0 && (
        <div className="relative border-t border-beige/60 bg-champagne/50 py-14 sm:py-16">
          <div className="editorial-container">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease }}
              className="flex flex-col items-center gap-8 sm:flex-row sm:justify-between"
            >
              {/* Texto izquierda */}
              <div>
                <p className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-taupe-muted">
                  Encuéntrame también en
                </p>
                <p className="mt-1.5 font-serif text-2xl italic text-taupe sm:text-[26px]">
                  @marianamx_ en todas las plataformas
                </p>
              </div>

              {/* Links sociales */}
              <div className="flex items-center gap-5 sm:gap-7">
                {activeSocials.map((social) => {
                  const SocialIcon = social.icon ? socialIconMap[social.icon] : null;
                  return (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col items-center gap-2 transition-opacity hover:opacity-80"
                      aria-label={`${social.label} de Mariana`}
                    >
                      <span className="flex h-11 w-11 items-center justify-center border border-beige bg-pearl shadow-editorialSoft transition-all duration-300 group-hover:border-taupe/50 group-hover:bg-champagne group-hover:shadow-editorial">
                        {SocialIcon && (
                          <SocialIcon className="h-4.5 w-4.5 text-taupe transition-transform duration-300 group-hover:scale-110" />
                        )}
                      </span>
                      <span className="font-sans text-[9px] font-medium uppercase tracking-[0.18em] text-taupe-muted">
                        {social.label}
                      </span>
                    </a>
                  );
                })}
              </div>
            </motion.div>

            {/* Línea decorativa con marca */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease }}
              className="mt-10 flex items-center gap-4 border-t border-beige/60 pt-8"
            >
              <span className="font-serif text-sm italic text-taupe-muted">Mariana Rios UGC</span>
              <span aria-hidden="true" className="h-px flex-1 bg-beige/60" />
              <span className="font-sans text-[9px] uppercase tracking-[0.24em] text-taupe-muted">
                UGC Creator · México · {new Date().getFullYear()}
              </span>
            </motion.div>
          </div>
        </div>
      )}
    </section>
  );
}
