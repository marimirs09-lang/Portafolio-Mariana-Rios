import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { profileData } from '../data/profile';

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

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-editorial ${
          isScrolled
            ? 'border-b border-beige/70 bg-pearl/90 py-3.5 backdrop-blur-md'
            : 'border-b border-transparent bg-pearl/60 py-5 backdrop-blur-[2px]'
        }`}
      >
        <div className="editorial-container flex items-center justify-between">
          {/* Logotipo Editorial */}
          <a
            href="#inicio"
            className="group inline-flex items-baseline gap-1.5 text-taupe transition-opacity hover:opacity-80"
            aria-label="Mariana Rios UGC — Ir al inicio"
          >
            <span className="font-serif text-2xl font-medium tracking-tight sm:text-[27px]">
              Mariana Rios
            </span>
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-taupe-muted transition-colors group-hover:text-taupe">
              UGC
            </span>
          </a>

          {/* Navegación Desktop */}
          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {profileData.navigation.slice(1, -1).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 font-sans text-xs font-normal uppercase tracking-[0.16em] text-taupe/85 transition-colors duration-300 hover:text-taupe after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-taupe after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Desktop + Social Icons + Botón Móvil */}
          <div className="flex items-center gap-3">
            {/* Social icons in navbar - desktop only */}
            <div className="hidden items-center gap-2 lg:flex">
              <a
                href="https://www.instagram.com/marianamx_"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Mariana"
                className="inline-flex h-8 w-8 items-center justify-center text-taupe-muted transition-colors hover:text-taupe"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://www.tiktok.com/@marianamx_"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok de Mariana"
                className="inline-flex h-8 w-8 items-center justify-center text-taupe-muted transition-colors hover:text-taupe"
              >
                <TikTokIcon className="h-3.5 w-3.5" />
              </a>
              <span aria-hidden="true" className="mx-1 h-4 w-px bg-beige/70" />
            </div>

            <a
              href="#contacto"
              className="hidden min-h-[40px] items-center gap-1.5 border border-taupe/35 px-5 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-taupe transition-all duration-300 ease-editorial hover:border-taupe hover:bg-taupe hover:text-pearl lg:inline-flex"
            >
              <span>Colaboremos</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-editorial-menu"
              aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              className="inline-flex h-11 w-11 items-center justify-center border border-beige/80 bg-pearl/80 text-taupe transition-colors hover:bg-champagne lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Menú Móvil Compacto y Editorial */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-editorial-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación móvil"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-pearl px-6 pb-10 pt-24 lg:hidden"
          >
            <div className="mx-auto flex w-full max-w-md flex-col">
              <p className="editorial-eyebrow mb-6 border-b border-beige/70 pb-3">
                Navegación
              </p>

              <nav aria-label="Menú móvil" className="flex flex-col divide-y divide-beige/50">
                {profileData.navigation.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.04 * idx,
                      duration: 0.3,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex items-baseline justify-between py-3.5 text-taupe transition-colors hover:text-taupe-deep"
                  >
                    <span className="font-serif text-3xl font-normal">{item.label}</span>
                    <span className="font-sans text-[11px] tracking-[0.2em] text-taupe-soft">
                      0{idx + 1}
                    </span>
                  </motion.a>
                ))}
              </nav>
            </div>

            <div className="mx-auto w-full max-w-md space-y-5 border-t border-beige/70 pt-6">
              {/* Social icons in mobile menu */}
              <div className="flex items-center justify-center gap-4">
                <a
                  href="https://www.instagram.com/marianamx_"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center border border-beige/80 text-taupe-muted transition-colors hover:text-taupe"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href="https://www.tiktok.com/@marianamx_"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="inline-flex h-10 w-10 items-center justify-center border border-beige/80 text-taupe-muted transition-colors hover:text-taupe"
                >
                  <TikTokIcon className="h-4 w-4" />
                </a>
              </div>

              <p className="text-center font-sans text-[11px] uppercase tracking-[0.24em] text-taupe-muted">
                {profileData.hero.categories.join(' · ')}
              </p>
              <a
                href="#contacto"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary w-full"
              >
                <span>Colaboremos</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
