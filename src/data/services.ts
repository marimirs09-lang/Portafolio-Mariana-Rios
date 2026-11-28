export type ServiceIconName =
  | 'film'
  | 'messageHeart'
  | 'packageOpen'
  | 'compass'
  | 'mic'
  | 'sparkles';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: ServiceIconName;
  formatTag: string;
}

export const servicesData = {
  eyebrow: 'Servicios UGC',
  title: 'Tu marca, mi creatividad.',
  description:
    'Creo contenido UGC pensado para captar la atención, comunicar el valor de tus productos y conectar con tu público ideal.',
  items: [
    {
      id: 'videos-ugc',
      number: '01',
      title: 'Videos UGC',
      description: 'Videos verticales para TikTok, Instagram Reels y campañas digitales.',
      icon: 'film',
      formatTag: '9:16 · Orgánico & Paid',
    },
    {
      id: 'resenas-testimonios',
      number: '02',
      title: 'Reseñas y testimonios',
      description: 'Experiencias reales que ayudan a transmitir confianza.',
      icon: 'messageHeart',
      formatTag: 'Prueba social auténtica',
    },
    {
      id: 'unboxing-demostraciones',
      number: '03',
      title: 'Unboxing y demostraciones',
      description: 'Contenido que muestra detalles, beneficios y experiencias de uso.',
      icon: 'packageOpen',
      formatTag: 'Primeras impresiones & Texturas',
    },
    {
      id: 'lifestyle-travel',
      number: '04',
      title: 'Lifestyle y Travel',
      description: 'Productos y servicios integrados en situaciones cotidianas y viajes.',
      icon: 'compass',
      formatTag: 'Hospitalidad & Día a día',
    },
    {
      id: 'voiceover-storytelling',
      number: '05',
      title: 'Voice Over y Storytelling',
      description: 'Narraciones que convierten características en historias atractivas.',
      icon: 'mic',
      formatTag: 'Narrativa emocional',
    },
    {
      id: 'creatividad-anuncios',
      number: '06',
      title: 'Creatividad para anuncios',
      description:
        'Videos con hooks, demostraciones y llamados a la acción para campañas publicitarias.',
      icon: 'sparkles',
      formatTag: 'Hooks · Retención · CTA',
    },
  ] as ServiceItem[],
} as const;

