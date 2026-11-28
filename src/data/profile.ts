export interface EditorialImageAsset {
  /** Ruta principal (puede ser .webp, .avif, .jpg o el placeholder .svg inicial) */
  src: string;
  /** Opcional: versión AVIF optimizada si deseas servir múltiples formatos */
  avifSrc?: string;
  /** Opcional: versión WebP optimizada si la ruta principal es .jpg/.png */
  webpSrc?: string;
  alt: string;
  width: number;
  height: number;
  /** Cambiar a false una vez reemplazada por una fotografía real de Mariana */
  isPlaceholder: boolean;
  replacePathHint: string;
}

export interface SocialChannelConfig {
  /** Activa o desactiva la visualización del canal en Contacto y Footer */
  enabled: boolean;
  label: string;
  handle: string;
  url: string;
  /** Icono a mostrar: 'instagram' | 'tiktok' | 'whatsapp' */
  icon?: 'instagram' | 'tiktok' | 'whatsapp';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface WhyAttribute {
  number: string;
  title: string;
  caption: string;
}

export const profileData = {
  brandName: 'Mariana Rios UGC',
  location: 'México',
  navigation: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Sobre mí', href: '#sobre-mi' },
    { label: 'Portafolio', href: '#portafolio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Esencia', href: '#por-que-trabajar-conmigo' },
    { label: 'Proceso', href: '#proceso' },
    { label: 'Contacto', href: '#contacto' },
  ],

  hero: {
    eyebrow: 'Mariana Rios UGC · México',
    title: 'Hola, soy Mariana.',
    subtitle: 'Contenido que conecta, convierte y enamora.',
    description:
      'Transformo productos, lugares y experiencias en historias auténticas para TikTok, Reels e Instagram. Contenido orgánico que se siente real, cercano y confiable — porque las mejores recomendaciones son las que parecen venir de una amiga.',
    categories: ['Beauty', 'Travel', 'Lifestyle', 'Fashion'],
    primaryCta: {
      label: 'Ver mi portafolio',
      href: '#portafolio',
    },
    secondaryCta: {
      label: 'Hablemos por WhatsApp',
      href: 'https://wa.me/5215559176533?text=Hola%20Mariana%2C%20vi%20tu%20portafolio%20UGC%20y%20me%20gustar%C3%ADa%20cotizar%20una%20colaboraci%C3%B3n%20%E2%9C%A8',
    },
    image: {
      src: '/images/hero/mariana-hero.jpg',
      alt: 'Retrato principal de Mariana UGC, creadora mexicana de contenido Beauty, Travel y Lifestyle',
      width: 688,
      height: 860,
      isPlaceholder: false,
      replacePathHint: 'public/images/hero/mariana-hero.jpg',
    } as EditorialImageAsset,
  },

  about: {
    eyebrow: 'Sobre mí',
    title: 'Un poquito sobre mí.',
    greeting: '¡Hola! Soy Mariana ✨',
    paragraphs: [
      'Soy creadora de contenido UGC y una apasionada del lifestyle, la belleza, los viajes y de descubrir esas pequeñas cosas que hacen especial el día a día.',
      'Me encanta compartir experiencias, descubrir nuevos lugares, probar productos y contar historias de una manera natural, cercana y auténtica.',
      'También disfruto mi vida corporativa, una faceta que forma parte de quién soy y que me ha permitido desarrollar una visión diferente sobre las marcas, las personas y la manera en que conectamos con ellas.',
      'A través de mi contenido busco combinar mi lado creativo, mi estilo de vida y mi personalidad para crear videos con los que las personas puedan identificarse.',
    ],
    closingStatement:
      'Porque creo que el mejor contenido no es el que parece perfecto, sino el que se siente real.',
    /** Galería adicional de retratos para sección "Sobre mí" */
    galleryImages: [
      {
        src: '/images/portraits/mariana-retrato-03.jpg',
        alt: 'Mariana en sesión lifestyle, retrato cercano con luz natural',
        width: 1050,
        height: 1400,
        isPlaceholder: false,
        replacePathHint: 'public/images/portraits/mariana-retrato-03.jpg',
      },
      {
        src: '/images/portraits/mariana-retrato-04.jpg',
        alt: 'Mariana en look casual, composición editorial urbana',
        width: 1143,
        height: 1400,
        isPlaceholder: false,
        replacePathHint: 'public/images/portraits/mariana-retrato-04.jpg',
      },
      {
        src: '/images/portraits/mariana-retrato-05.jpg',
        alt: 'Mariana retrato personal, atmósfera cálida e íntima',
        width: 787,
        height: 1400,
        isPlaceholder: false,
        replacePathHint: 'public/images/portraits/mariana-retrato-05.jpg',
      },
    ] as EditorialImageAsset[],
    portraitImage: {
      src: '/images/portraits/mariana-retrato-01.jpg',
      alt: 'Fotografía personal de Mariana en composición editorial frente a vista urbana',
      width: 1131,
      height: 1400,
      isPlaceholder: false,
      replacePathHint: 'public/images/portraits/mariana-retrato-01.jpg',
    } as EditorialImageAsset,
    lifestyleImage: {
      src: '/images/lifestyle/mariana-cotidiano-01.jpg',
      alt: 'Mariana durante un viaje en Roma frente al Coliseo',
      width: 1138,
      height: 910,
      isPlaceholder: false,
      replacePathHint: 'public/images/lifestyle/mariana-cotidiano-01.jpg',
    } as EditorialImageAsset,
  },

  whyWorkWithMe: {
    eyebrow: 'Por qué trabajar conmigo',
    title: 'Contenido real, conexiones auténticas.',
    paragraphs: [
      'Creo que las mejores recomendaciones son aquellas que se sienten como el consejo de una amiga, no como un anuncio.',
      'Me gusta crear contenido cercano, espontáneo y visualmente atractivo, donde los productos forman parte de experiencias reales y las personas puedan sentirse identificadas.',
      'Cada video es una oportunidad para transmitir confianza, despertar curiosidad y conectar genuinamente.',
    ],
    attributes: [
      {
        number: 'I',
        title: 'Autenticidad',
        caption: 'Expresión natural frente a cámara que genera credibilidad orgánica.',
      },
      {
        number: 'II',
        title: 'Cercanía',
        caption: 'Comunicación cálida y empática, como una recomendación genuina.',
      },
      {
        number: 'III',
        title: 'Creatividad',
        caption: 'Cuidado estético, luz natural y narrativa visual con intención.',
      },
      {
        number: 'IV',
        title: 'Perspectiva profesional y personal',
        caption: 'Equilibrio entre sensibilidad creativa, cumplimiento y visión de marca.',
      },
    ] as WhyAttribute[],
    editorialImage: {
      src: '/images/portraits/mariana-esencia-02.jpg',
      alt: 'Retrato natural de Mariana UGC con luz cálida al aire libre',
      width: 960,
      height: 1200,
      isPlaceholder: false,
      replacePathHint: 'public/images/portraits/mariana-esencia-02.jpg',
    } as EditorialImageAsset,
  },

  process: {
    eyebrow: 'Proceso de trabajo',
    title: 'De una idea a una historia.',
    steps: [
      {
        number: '01',
        title: 'Brief',
        description: 'Conocemos tu marca, objetivos y necesidades.',
      },
      {
        number: '02',
        title: 'Dirección creativa',
        description: 'Definimos concepto, estilo y propuesta.',
      },
      {
        number: '03',
        title: 'Creación',
        description: 'Produzco contenido auténtico y visualmente cuidado.',
      },
      {
        number: '04',
        title: 'Entrega',
        description: 'Recibes el contenido acordado, listo para utilizarse.',
      },
    ] as ProcessStep[],
  },

  contact: {
    eyebrow: 'Contacto comercial',
    title: 'Hagamos algo increíble juntas.',
    description:
      'Me encantaría conocer tu marca, descubrir tus ideas y crear contenido que conecte con tu audiencia.',
    closing: '¿Tienes un proyecto en mente? ¡Hablemos!',
    /** Correo comercial */
    email: 'contacto@marianarios.com.mx',
    emailSubject: 'Colaboración UGC — Mariana Rios UGC',
    /** WhatsApp directo */
    whatsapp: {
      enabled: true,
      label: 'WhatsApp',
      handle: '+52 55 5917 6533',
      url: 'https://wa.me/5215559176533?text=Hola%20Mariana%2C%20vi%20tu%20portafolio%20UGC%20y%20me%20gustar%C3%ADa%20cotizar%20una%20colaboraci%C3%B3n%20%E2%9C%A8',
      icon: 'whatsapp',
    } as SocialChannelConfig,
    /** Instagram real de Mariana */
    instagram: {
      enabled: true,
      label: 'Instagram',
      handle: '@marianamx_',
      url: 'https://www.instagram.com/marianamx_',
      icon: 'instagram',
    } as SocialChannelConfig,
    /** TikTok real de Mariana */
    tiktok: {
      enabled: true,
      label: 'TikTok',
      handle: '@marianamx_',
      url: 'https://www.tiktok.com/@marianamx_',
      icon: 'tiktok',
    } as SocialChannelConfig,
  },
} as const;

