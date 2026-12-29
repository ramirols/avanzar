export interface PhoneContact {
  display: string;
  tel: string;
  hasWhatsapp: boolean;
}

export interface SocialLink {
  platform: 'facebook' | 'instagram' | 'tiktok' | 'youtube';
  label: string;
  url: string;
  published: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface InstitutionalPrinciple {
  title: string;
  description: string;
  accent: 'blue' | 'teal' | 'magenta';
}

const rawSiteUrl = (import.meta.env.SITE ?? 'https://avanzar.velyonsoft.com/').trim();
const normalizedSiteUrl = rawSiteUrl.endsWith('/') ? rawSiteUrl : `${rawSiteUrl}/`;
const indexationEnabled = import.meta.env.PUBLIC_INDEX_SITE === 'true';

export const siteConfig = {
  siteName: 'Centro de Terapias Avanzar',
  shortName: 'Avanzar',
  tagline: 'Cada pequeño paso es un gran avance.',
  heroDescription:
    'Centro especializado en ayudar a niños, adolescentes, adultos y familias a alcanzar su máximo potencial a través de terapias especializadas.',
  locale: 'es-PE',
  language: 'es',
  siteUrl: normalizedSiteUrl,
  indexationEnabled,
  seo: {
    title: 'Centro de Terapias Avanzar | Terapias en San Martín de Porres, Lima',
    description:
      'Centro especializado en ayudar a niños, adolescentes, adultos y familias a alcanzar su máximo potencial. Terapias, talleres grupales y asesoría nutricional en San Martín de Porres, Lima.',
    ogImagePath: '/og-avanzar.png',
    ogImageAlt: 'Centro de Terapias Avanzar — San Martín de Porres, Lima',
  },
  contact: {
    whatsappPrimary: {
      display: '991 926 015',
      digits: '51991926015',
      label: 'WhatsApp principal',
    },
    phones: [
      {
        display: '991 926 015',
        tel: '+51991926015',
        hasWhatsapp: true,
      },
      {
        display: '993 749 996',
        tel: '+51993749996',
        hasWhatsapp: true,
      },
    ] satisfies PhoneContact[],
    defaultWhatsappMessage:
      'Hola, encontré la página web del Centro de Terapias Avanzar y quisiera recibir información sobre sus terapias y talleres.',
    address: {
      street: 'Jr. Manuel Villar 193, 1er piso',
      additionalEntrance: 'Jr. Manuel Villar 191 y 193, Urb. Ingeniería',
      urbanization: 'Urb. Ingeniería',
      district: 'San Martín de Porres',
      city: 'Lima',
      country: 'Perú',
      reference: 'A la altura de la 1ra cuadra de la Av. Eduardo de Habich',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Jr.+Manuel+Villar+193+Urb.+Ingenieria+San+Martin+de+Porres+Lima+Peru',
    },
    schedule: {
      summary: 'Lunes a Sábado: previa cita y según programación de talleres',
    },
  },
  // Registrar aquí los enlaces oficiales cuando el cliente los confirme y cambiar published a true.
  socials: [] as SocialLink[],
  navigation: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Terapias', href: '#terapias' },
    { label: 'Talleres', href: '#talleres' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Contacto', href: '#contacto' },
  ] satisfies NavItem[],
  about: {
    heading: 'Un equipo que acompaña cada paso',
    lead: 'En el Centro de Terapias Avanzar creemos que cada persona merece un espacio cálido, respetuoso y preparado para impulsar su desarrollo a su propio ritmo.',
    body: 'Acompañamos a niños, adolescentes, adultos y familias desde una mirada cercana y profesional, integrando terapias especializadas, talleres grupales y orientación integral en un ambiente pensado para generar confianza desde el primer encuentro.',
    teamPhotoAuthorized: true,
    teamPhotoAlt: 'Fotografía grupal del equipo del Centro de Terapias Avanzar',
    teamPhotoCaption: 'Nuestro equipo en el Centro de Terapias Avanzar',
    principles: [
      {
        title: 'Atención cercana y humana',
        description:
          'Escuchamos a cada familia para comprender sus inquietudes y acompañar cada proceso con respeto y calidez.',
        accent: 'blue',
      },
      {
        title: 'Ritmo individual',
        description:
          'Adaptamos las estrategias terapéuticas a las necesidades reales de niños, adolescentes y adultos.',
        accent: 'teal',
      },
      {
        title: 'Trabajo con la familia',
        description:
          'Involucramos a padres, madres y cuidadores para que los avances continúen más allá de cada sesión.',
        accent: 'magenta',
      },
    ] satisfies InstitutionalPrinciple[],
  },
  privacy: {
    notice:
      'La información presentada en este sitio es de carácter orientativo y no sustituye una evaluación profesional presencial.',
    mediaAuthorizationNote:
      'Protegemos la privacidad de niños, adolescentes y familias: las imágenes y videos con menores se publican únicamente con autorización expresa.',
  },
  credits: {
    showDeveloperCredit: true,
    developerName: 'VelyonSoft',
    developerUrl: 'https://www.velyonsoft.com/',
  },
} as const;
