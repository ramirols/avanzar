import type { ImageMetadata } from 'astro';
import materialesImg from '../assets/images/materiales-sensoriales.webp';
import dinamicaImg from '../assets/images/dinamica-grupal-detalle.webp';

export interface WorkshopItem {
  id: string;
  title: string;
  summary: string;
  published: boolean;
}

export interface WorkshopPhoto {
  id: string;
  image: ImageMetadata;
  alt: string;
  authorized: boolean;
}

export interface WorkshopVideo {
  id: string;
  title: string;
  caption: string;
  src: string;
  posterSrc: string;
  width: number;
  height: number;
  muteAudio: boolean;
  authorized: boolean;
}

export const workshopsSection = {
  eyebrow: 'Talleres y actividades',
  heading: 'Aprender, compartir y crecer juntos.',
  description:
    'Habilidades sociales y funciones ejecutivas en dinámicas grupales guiadas. Consulta los próximos talleres, grupos y disponibilidad.',
  ctaLabel: 'Consultar por WhatsApp',
  ctaMessage:
    'Hola, encontré la página web del Centro de Terapias Avanzar y quisiera consultar sobre los talleres grupales, fechas, grupos y disponibilidad.',
} as const;

export const workshops: WorkshopItem[] = [
  {
    id: 'habilidades-sociales',
    title: 'Habilidades sociales',
    summary: 'Convivencia, escucha activa, turnos de conversación y cooperación entre pares.',
    published: true,
  },
  {
    id: 'funciones-ejecutivas',
    title: 'Funciones ejecutivas',
    summary: 'Atención, planificación, memoria de trabajo y autonomía mediante materiales concretos.',
    published: true,
  },
];

export const workshopPhotos: WorkshopPhoto[] = [
  {
    id: 'materiales-taller',
    image: materialesImg,
    alt: 'Materiales lúdicos y sensoriales empleados en los talleres del Centro de Terapias Avanzar',
    authorized: true,
  },
  {
    id: 'dinamica-grupal',
    image: dinamicaImg,
    alt: 'Detalle de dinámica grupal en círculo sobre césped sintético en el Centro de Terapias Avanzar',
    authorized: true,
  },
];

/**
 * Videos verticales proporcionados por el cliente (478x850).
 * Se integran dentro de Talleres y actividades únicamente cuando cuentan con autorización expresa
 * y versión comprimida sin audio personal en public/media/.
 */
export const workshopVideos: WorkshopVideo[] = [
  {
    id: 'video-presentacion-taller',
    title: 'Actividad expresiva en taller',
    caption: 'Dinámica de expresión oral y confianza frente al grupo.',
    src: '/media/video-01-silencio.mp4',
    posterSrc: '/media/video-01-poster.webp',
    width: 478,
    height: 850,
    muteAudio: true,
    authorized: false,
  },
  {
    id: 'video-taller-cocina',
    title: 'Taller práctico colaborativo',
    caption: 'Experiencia sensorial y trabajo en equipo paso a paso.',
    src: '/media/video-02-silencio.mp4',
    posterSrc: '/media/video-02-poster.webp',
    width: 478,
    height: 850,
    muteAudio: true,
    authorized: false,
  },
];
