export type ServiceIcon =
  | 'sparkles'
  | 'message-square'
  | 'heart'
  | 'users'
  | 'book-open';

export type ServiceCardTheme = 'rose' | 'teal' | 'rose-soft' | 'violet' | 'amber';

export interface ServiceItem {
  id: string;
  title: string;
  focusAreas: string[];
  description: string;
  accompaniment: string;
  icon: ServiceIcon;
  theme: ServiceCardTheme;
  featured?: boolean;
  whatsappMessage: string;
  published: boolean;
}

export const servicesSection = {
  eyebrow: 'Nuestros servicios',
  heading: 'Cuidamos cada etapa de la vida',
  subtitle: 'Consulta directamente por WhatsApp.',
  ctaLabel: 'Consultar por WhatsApp',
} as const;

export const services: ServiceItem[] = [
  {
    id: 'terapias-ninos',
    title: 'Terapias para niños',
    focusAreas: ['Lenguaje', 'Aprendizaje', 'Sensorial'],
    description:
      'Acompañamos el desarrollo infantil fortaleciendo la comunicación, los procesos de aprendizaje y la integración sensorial en un entorno cálido.',
    accompaniment:
      'Sesiones presenciales adaptadas al ritmo de cada niño, con orientación continua para madres, padres y cuidadores.',
    icon: 'sparkles',
    theme: 'rose',
    featured: true,
    whatsappMessage:
      'Hola, encontré la página web del Centro de Terapias Avanzar y quisiera recibir información sobre las terapias para niños (lenguaje, aprendizaje o sensorial).',
    published: true,
  },
  {
    id: 'terapias-adolescentes',
    title: 'Terapias para adolescentes',
    focusAreas: ['TCC', 'Emocional'],
    description:
      'Espacio seguro con terapia cognitivo-conductual y acompañamiento emocional para fortalecer la autorregulación y confianza.',
    accompaniment:
      'Trabajo cercano que promueve herramientas prácticas y diálogo saludable con la familia.',
    icon: 'message-square',
    theme: 'teal',
    whatsappMessage:
      'Hola, encontré la página web del Centro de Terapias Avanzar y quisiera recibir información sobre las terapias para adolescentes (TCC y apoyo emocional).',
    published: true,
  },
  {
    id: 'terapias-adultos',
    title: 'Terapias para adultos',
    focusAreas: ['Individual', 'Pareja', 'Mindfulness'],
    description:
      'Atención psicológica individual, de pareja y mindfulness enfocada en el bienestar emocional y vincular.',
    accompaniment:
      'Acompañamiento confidencial y respetuoso orientado a potenciar tus propios recursos.',
    icon: 'heart',
    theme: 'rose-soft',
    whatsappMessage:
      'Hola, encontré la página web del Centro de Terapias Avanzar y quisiera recibir información sobre las terapias para adultos (individual, pareja o mindfulness).',
    published: true,
  },
  {
    id: 'talleres-grupales',
    title: 'Talleres grupales',
    focusAreas: ['Habilidades Sociales', 'Funciones Ejecutivas'],
    description:
      'Actividades dinámicas para aprender, compartir y fortalecer la convivencia, atención y autonomía.',
    accompaniment:
      'Grupos guiados por especialistas según programación vigente y evaluación previa.',
    icon: 'users',
    theme: 'violet',
    whatsappMessage:
      'Hola, encontré la página web del Centro de Terapias Avanzar y quisiera recibir información sobre los talleres grupales de habilidades sociales y funciones ejecutivas.',
    published: true,
  },
  {
    id: 'asesoria-nutricional',
    title: 'Asesoría nutricional integral',
    focusAreas: ['Orientación alimentaria', 'Bienestar familiar'],
    description:
      'Orientación práctica en hábitos alimentarios sostenibles para acompañar el bienestar cotidiano familiar.',
    accompaniment:
      'Recomendaciones claras adaptadas a la rutina de niños, adolescentes, adultos y familias.',
    icon: 'book-open',
    theme: 'amber',
    whatsappMessage:
      'Hola, encontré la página web del Centro de Terapias Avanzar y quisiera recibir información sobre la asesoría nutricional integral.',
    published: true,
  },
];
