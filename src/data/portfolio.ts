// Categorías: las de marca primero, Travel al final como contenido extra
export const PORTFOLIO_CATEGORIES = [
  'Todos',
  'Beauty & Skincare',
  'Product Experiences',
  'Lifestyle',
  'Fashion & Style',
  'Travel & Hospitality',
] as const;

export type PortfolioFilterCategory = (typeof PORTFOLIO_CATEGORIES)[number];
export type PortfolioCategory = Exclude<PortfolioFilterCategory, 'Todos'>;

export interface PortfolioVideoItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  concept: string;
  format: string;
  duration: string;
  posterSrc: string;
  videoSrc: string;
  isPlaceholder: boolean;
}

export const portfolioData = {
  eyebrow: 'Portafolio seleccionado',
  title: 'Una muestra de mi mundo.',
  subtitle:
    'Historias en formato vertical 9:16 creadas para cautivar desde los primeros segundos.',
  categories: PORTFOLIO_CATEGORIES,
  items: [
    // ─── Beauty & Skincare ─────────────────────────────────────────────────────
    {
      id: 'beauty-resena-fragancia',
      title: 'Reseña sensorial de fragancia',
      category: 'Beauty & Skincare',
      concept:
        'Recomendación cercana frente a cámara con audio directo, notas olfativas y presencia natural.',
      format: 'Vertical 9:16 · Beauty & Fragrance',
      duration: '0:44',
      posterSrc: '/images/beauty/cover-beauty-fragancia-01.jpg',
      videoSrc: '/videos/beauty/beauty-fragancia-01.mp4',
      isPlaceholder: false,
    },
    {
      id: 'beauty-bodybalance',
      title: 'Rutina body balance y bienestar',
      category: 'Beauty & Skincare',
      concept:
        'Contenido de bienestar y cuidado personal con actitud natural, recomendación honesta y energía positiva.',
      format: 'Vertical 9:16 · Wellness & Self-care',
      duration: '1:23',
      posterSrc: '/images/beauty/cover-beauty-bodybalance-02.jpg',
      videoSrc: '/videos/beauty/beauty-bodybalance-02.mp4',
      isPlaceholder: false,
    },
    {
      id: 'beauty-vichy-skincare',
      title: 'Rutina facial hidratante y aplicación de sérum',
      category: 'Beauty & Skincare',
      concept:
        'Reseña cercana de cuidado facial mostrando textura, aplicación y beneficios de hidratación con ácido hialurónico.',
      format: 'Vertical 9:16 · Skincare & Serum',
      duration: '0:53',
      posterSrc: '/images/beauty/cover-beauty-vichy-03.jpg',
      videoSrc: '/videos/beauty/beauty-vichy-03.mp4',
      isPlaceholder: false,
    },

    // ─── Product Experiences ───────────────────────────────────────────────────
    {
      id: 'products-demostracion-hogar',
      title: 'Demostración práctica y reseña en el hogar',
      category: 'Product Experiences',
      concept:
        'Muestra real de textura, funcionalidad cotidiana y recomendación honesta con voice over.',
      format: 'Vertical 9:16 · Demo & Review',
      duration: '0:36',
      posterSrc: '/images/products/cover-products-hogar-01.jpg',
      videoSrc: '/videos/products/products-hogar-01.mp4',
      isPlaceholder: false,
    },
    {
      id: 'products-scaie-experiencia',
      title: 'Storytelling digital y experiencia de marca',
      category: 'Product Experiences',
      concept:
        'Narrativa cotidiana en primera persona conectando una necesidad real con la solución de marca de forma orgánica.',
      format: 'Vertical 9:16 · Brand Storytelling',
      duration: '0:48',
      posterSrc: '/images/products/cover-products-scaie-02.jpg',
      videoSrc: '/videos/products/products-scaie-02.mp4',
      isPlaceholder: false,
    },

    // ─── Lifestyle ─────────────────────────────────────────────────────────────
    {
      id: 'lifestyle-lanzamiento-nocturno',
      title: 'Experiencia nocturna en evento de marca',
      category: 'Lifestyle',
      concept:
        'Cobertura dinámica de evento especial, atmósfera inmersiva y momentos clave de experiencia.',
      format: 'Vertical 9:16 · Event & Lifestyle',
      duration: '0:23',
      posterSrc: '/images/lifestyle/cover-lifestyle-evento-01.jpg',
      videoSrc: '/videos/lifestyle/lifestyle-evento-01.mp4',
      isPlaceholder: false,
    },
    {
      id: 'lifestyle-cronica-evento',
      title: 'Crónica cercana: gastronomía y detalles de marca',
      category: 'Lifestyle',
      concept:
        'Storytelling espontáneo en primera persona integrando hospitalidad, regalos y ambiente real.',
      format: 'Vertical 9:16 · Vlog & Storytelling',
      duration: '0:30',
      posterSrc: '/images/lifestyle/cover-lifestyle-experiencia-02.jpg',
      videoSrc: '/videos/lifestyle/lifestyle-experiencia-02.mp4',
      isPlaceholder: false,
    },

    // ─── Fashion & Style ───────────────────────────────────────────────────────
    {
      id: 'fashion-estilismo-movimiento',
      title: 'Estilismo de noche y presencia en movimiento',
      category: 'Fashion & Style',
      concept:
        'Actitud natural frente a cámara, detalles de accesorios y transición fluida en interior cálido.',
      format: 'Vertical 9:16 · Lookbook',
      duration: '0:11',
      posterSrc: '/images/lifestyle/cover-fashion-look-01.jpg',
      videoSrc: '/videos/lifestyle/fashion-look-01.mp4',
      isPlaceholder: false,
    },

    // ─── Travel & Hospitality — Contenido extra ────────────────────────────────
    {
      id: 'travel-postales-canales',
      title: 'Postales en movimiento: canales y arquitectura',
      category: 'Travel & Hospitality',
      concept:
        'Narrativa visual de viaje, estilismo casual europeo y captura espontánea del destino.',
      format: 'Vertical 9:16 · Travel Storytelling',
      duration: '0:26',
      posterSrc: '/images/travel/cover-travel-venecia-01.jpg',
      videoSrc: '/videos/travel/travel-venecia-01.mp4',
      isPlaceholder: false,
    },
    {
      id: 'travel-escapada-naturaleza',
      title: 'Ruta natural y desconexión al aire libre',
      category: 'Travel & Hospitality',
      concept:
        'Recorrido inmersivo con luz natural, texturas orgánicas y ritmo contemplativo de viaje.',
      format: 'Vertical 9:16 · Travel & Nature',
      duration: '0:26',
      posterSrc: '/images/travel/cover-travel-naturaleza-02.jpg',
      videoSrc: '/videos/travel/travel-naturaleza-02.mp4',
      isPlaceholder: false,
    },
  ] as PortfolioVideoItem[],
};
