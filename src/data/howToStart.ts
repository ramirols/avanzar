export interface HowToStartStep {
  id: string;
  title: string;
  description: string;
  includeWhatsappAction?: boolean;
  whatsappLabel?: string;
  whatsappMessage?: string;
}

export const howToStartSection = {
  heading: '¿Cómo comenzar?',
  description: 'Un primer contacto sencillo, directo y cercano.',
} as const;

export const howToStartSteps: HowToStartStep[] = [
  {
    id: 'escribenos',
    title: 'Escríbenos',
    description: 'Cuéntanos qué servicio te interesa.',
    includeWhatsappAction: true,
    whatsappLabel: 'Escribir por WhatsApp',
    whatsappMessage:
      'Hola, encontré la página web del Centro de Terapias Avanzar y quisiera contarles qué servicio me interesa.',
  },
  {
    id: 'resuelve-tus-dudas',
    title: 'Resuelve tus dudas',
    description: 'Consulta información y disponibilidad de atención.',
  },
  {
    id: 'coordina-tu-visita',
    title: 'Coordina tu visita',
    description: 'El equipo te orientará para coordinar el siguiente paso.',
  },
];
