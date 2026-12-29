import type { ImageMetadata } from 'astro';
import materialesImg from '../assets/images/materiales-sensoriales.webp';
import dinamicaImg from '../assets/images/dinamica-grupal-detalle.webp';

export interface WorkshopItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: ImageMetadata;
  imageAlt: string;
  accent: 'magenta' | 'teal' | 'blue';
  published: boolean;
}

export const workshopsSection = {
  eyebrow: 'Talleres grupales',
  heading: 'Aprender, compartir y crecer',
  intro:
    'Complementamos el trabajo terapéutico con talleres grupales diseñados para fortalecer habilidades prácticas en un ambiente participativo y cercano. La apertura y horarios responden a la programación vigente del centro.',
  ctaLabel: 'Consultar próximos talleres',
  ctaMessage:
    'Hola, encontré su página web y quisiera consultar sobre los próximos talleres grupales disponibles en el Centro de Terapias Avanzar.',
  scheduleNote: 'Horarios y grupos según programación vigente y previa cita.',
} as const;

export const workshops: WorkshopItem[] = [
  {
    id: 'habilidades-sociales',
    title: 'Habilidades Sociales',
    subtitle: 'Convivencia, escucha y comunicación con pares',
    description:
      'Dinámicas grupales guiadas donde se practican turnos de conversación, empatía, cooperación y resolución respetuosa de situaciones cotidianas.',
    highlights: [
      'Juegos cooperativos y dinámicas de grupo',
      'Expresión emocional en un entorno cuidado',
      'Acompañamiento cercano durante cada actividad',
    ],
    image: dinamicaImg,
    imageAlt:
      'Detalle de dinámica grupal en círculo sobre césped sintético en el Centro de Terapias Avanzar',
    accent: 'teal',
    published: true,
  },
  {
    id: 'funciones-ejecutivas',
    title: 'Funciones Ejecutivas',
    subtitle: 'Atención, organización y autonomía en acción',
    description:
      'Propuestas lúdicas y sensoriales orientadas a ejercitar la planificación, la flexibilidad, la memoria de trabajo y el seguimiento de consignas.',
    highlights: [
      'Materiales concretos y actividades manipulativas',
      'Retos progresivos acordes a cada grupo',
      'Orientación práctica para reforzar en casa',
    ],
    image: materialesImg,
    imageAlt:
      'Materiales terapéuticos y sensoriales utilizados en las sesiones y talleres de Avanzar',
    accent: 'magenta',
    published: true,
  },
];
