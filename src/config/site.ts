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
  sectionId: string;
}

const rawSiteUrl = (import.meta.env.SITE ?? 'https://avanzar.velyonsoft.com/').trim();
const normalizedSiteUrl = rawSiteUrl.endsWith('/') ? rawSiteUrl : `${rawSiteUrl}/`;
const indexationEnabled = import.meta.env.PUBLIC_INDEX_SITE === 'true';

export const siteConfig = {
  siteName: 'Centro de Terapias Avanzar',
  shortName: 'Avanzar',
  subtitle: 'Centro de Terapias',
  heroEyebrow: 'Un espacio para ti y tu familia',
  heroTitleLines: ['Acompañar.', 'Aprender.', 'Avanzar.'] as const,
  heroDescription:
    'Encuentra orientación para cada etapa y conoce los servicios de Avanzar.',
  institutionalDescription:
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
      display: '987 235 933',
      digits: '51987235933',
      label: 'WhatsApp principal',
    },
    phones: [
      {
        display: '987 235 933',
        tel: '+51987235933',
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
    { label: 'Inicio', href: '#inicio', sectionId: 'inicio' },
    { label: 'Terapias', href: '#terapias', sectionId: 'terapias' },
    { label: 'Talleres', href: '#talleres', sectionId: 'talleres' },
    { label: 'Nosotros', href: '#nosotros', sectionId: 'nosotros' },
    { label: 'Cómo empezar', href: '#como-empezar', sectionId: 'como-empezar' },
    { label: 'Contacto', href: '#contacto', sectionId: 'contacto' },
  ] satisfies NavItem[],
  about: {
    eyebrow: 'Conoce Avanzar',
    heading: 'Un equipo cercano a cada familia.',
    lead: 'En el Centro de Terapias Avanzar creemos que cada persona merece un espacio cálido, respetuoso y preparado para impulsar su desarrollo a su propio ritmo.',
    body: 'Acompañamos a niños, adolescentes, adultos y familias desde una mirada cercana y profesional, integrando terapias especializadas, talleres grupales y orientación integral en un ambiente pensado para generar confianza desde el primer encuentro.',
    ctaLabel: 'Conversemos por WhatsApp',
    ctaMessage:
      'Hola, encontré la página web del Centro de Terapias Avanzar y quisiera conversar con ustedes para recibir orientación.',
    teamPhotoAuthorized: true,
    teamPhotoAlt: 'Fotografía grupal del equipo del Centro de Terapias Avanzar',
  },
  contactSection: {
    heading: 'Demos juntos el siguiente paso.',
    description:
      '¿Tienes dudas sobre las terapias o talleres? Conversemos directamente por WhatsApp.',
    ctaLabel: 'Escríbenos por WhatsApp',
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
