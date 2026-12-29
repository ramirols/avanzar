export type ServiceIcon =
  | 'sparkles'
  | 'compass'
  | 'heart-handshake'
  | 'users'
  | 'apple';

export type BrandAccent = 'blue' | 'magenta' | 'teal' | 'violet' | 'amber';

export interface ServiceItem {
  id: string;
  title: string;
  focusAreas: string[];
  description: string;
  accompaniment: string;
  icon: ServiceIcon;
  accent: BrandAccent;
  featured?: boolean;
  whatsappMessage: string;
  published: boolean;
}

export const servicesSection = {
  eyebrow: 'Áreas de atención',
  heading: 'Encontramos juntos la manera de avanzar',
  intro:
    'Ofrecemos acompañamiento terapéutico especializado para cada etapa de la vida, adaptado a las necesidades particulares de cada persona y su familia.',
  ctaLabel: 'Consultar sobre esta terapia',
} as const;

export const services: ServiceItem[] = [
  {
    id: 'terapias-ninos',
    title: 'Terapias para Niños',
    focusAreas: ['Lenguaje', 'Aprendizaje', 'Sensorial'],
    description:
      'Acompañamos el desarrollo infantil fortaleciendo la comunicación, los procesos de aprendizaje y la integración sensorial en un entorno cálido y estructurado.',
    accompaniment:
      'Sesiones presenciales adaptadas al ritmo de cada niño, con orientación continua para madres, padres y cuidadores.',
    icon: 'sparkles',
    accent: 'blue',
    featured: true,
    whatsappMessage:
      'Hola, encontré su página web y quisiera recibir información sobre las terapias para niños (lenguaje, aprendizaje o sensorial).',
    published: true,
  },
  {
    id: 'terapias-adolescentes',
    title: 'Terapias para Adolescentes',
    focusAreas: ['TCC', 'Emocional'],
    description:
      'Brindamos un espacio seguro de escucha y herramientas prácticas mediante terapia cognitivo-conductual y acompañamiento emocional para esta etapa de cambios.',
    accompaniment:
      'Trabajo cercano que promueve la autorregulación, la confianza personal y el diálogo saludable con la familia.',
    icon: 'compass',
    accent: 'teal',
    whatsappMessage:
      'Hola, encontré su página web y quisiera recibir información sobre las terapias para adolescentes (TCC y apoyo emocional).',
    published: true,
  },
  {
    id: 'terapias-adultos',
    title: 'Terapias para Adultos',
    focusAreas: ['Individual', 'Pareja', 'Mindfulness'],
    description:
      'Atención psicológica orientada al bienestar personal y vincular, integrando sesiones individuales, terapia de pareja y prácticas de atención plena.',
    accompaniment:
      'Un acompañamiento respetuoso y confidencial enfocado en el equilibrio emocional y los recursos propios de cada persona.',
    icon: 'heart-handshake',
    accent: 'violet',
    whatsappMessage:
      'Hola, encontré su página web y quisiera recibir información sobre las terapias para adultos (individual, pareja o mindfulness).',
    published: true,
  },
  {
    id: 'talleres-grupales',
    title: 'Talleres grupales',
    focusAreas: ['Habilidades Sociales', 'Funciones Ejecutivas'],
    description:
      'Espacios dinámicos en grupos reducidos para practicar la convivencia, la comunicación con pares, la planificación, la atención y la autonomía.',
    accompaniment:
      'Actividades guiadas por especialistas según la programación vigente del centro y previa evaluación de ingreso.',
    icon: 'users',
    accent: 'magenta',
    whatsappMessage:
      'Hola, encontré su página web y quisiera recibir información sobre los talleres grupales de habilidades sociales y funciones ejecutivas.',
    published: true,
  },
  {
    id: 'asesoria-nutricional',
    title: 'Asesoría Nutricional Integral',
    focusAreas: ['Orientación alimentaria', 'Bienestar familiar'],
    description:
      'Acompañamiento nutricional pensado para apoyar la salud cotidiana, construir hábitos alimentarios sostenibles y complementar el desarrollo integral.',
    accompaniment:
      'Recomendaciones claras y realistas adaptadas a la rutina diaria de niños, adolescentes, adultos y familias.',
    icon: 'apple',
    accent: 'amber',
    whatsappMessage:
      'Hola, encontré su página web y quisiera recibir información sobre la asesoría nutricional integral.',
    published: true,
  },
];
