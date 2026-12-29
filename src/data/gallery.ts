import type { ImageMetadata } from 'astro';
import equipoImg from '../assets/images/equipo-avanzar.webp';
import materialesImg from '../assets/images/materiales-sensoriales.webp';
import dinamicaImg from '../assets/images/dinamica-grupal-detalle.webp';

export interface GalleryPhotoItem {
  id: string;
  mediaType: 'image';
  title: string;
  caption: string;
  category: string;
  image: ImageMetadata;
  alt: string;
  aspectClass: 'aspect-[4/3]' | 'aspect-[5/4]' | 'aspect-square';
  featured?: boolean;
  authorized: boolean;
}

export interface GalleryVideoItem {
  id: string;
  mediaType: 'video';
  title: string;
  caption: string;
  category: string;
  /** Ruta relativa desde /public cuando el video cuente con autorización expresa (ej. /media/video-01.mp4). */
  src: string;
  /** Imagen de portada optimizada en /public/media/ para evitar precarga innecesaria. */
  posterSrc: string;
  /** Ancho y alto reales del video vertical (478x850 -> relación ~9:16). */
  width: number;
  height: number;
  /** Mantener en true si el audio o voces no cuentan con autorización de difusión. */
  muteAudio: boolean;
  authorized: boolean;
}

export type GalleryItem = GalleryPhotoItem | GalleryVideoItem;

export const gallerySection = {
  eyebrow: 'Galería',
  heading: 'Pequeños momentos, grandes aprendizajes',
  intro:
    'Una muestra del ambiente, los materiales y el equipo humano que dan vida al Centro de Terapias Avanzar.',
  privacyNote:
    'Por cuidado y respeto a la privacidad de los menores y sus familias, las fotografías y videos donde aparecen participantes se incorporan únicamente tras contar con autorización expresa.',
} as const;

export const galleryPhotos: GalleryPhotoItem[] = [
  {
    id: 'dinamica-circulo',
    mediaType: 'image',
    title: 'Encuentro y dinámica grupal',
    caption: 'Actividades participativas pensadas para compartir, integrarse y avanzar juntos.',
    category: 'Dinámica grupal',
    image: dinamicaImg,
    alt: 'Participantes reunidos en círculo sobre césped sintético durante una dinámica guiada',
    aspectClass: 'aspect-[5/4]',
    featured: true,
    authorized: true,
  },
  {
    id: 'materiales-terapeuticos',
    mediaType: 'image',
    title: 'Materiales sensoriales y lúdicos',
    caption: 'Recursos concretos para estimular el lenguaje, la motricidad fina y el juego simbólico.',
    category: 'Materiales',
    image: materialesImg,
    alt: 'Masas moldeables, cortadores y materiales lúdicos sobre mesa de trabajo terapéutico',
    aspectClass: 'aspect-[4/3]',
    authorized: true,
  },
  {
    id: 'equipo-institucional',
    mediaType: 'image',
    title: 'Nuestro equipo humano',
    caption: 'Profesionales comprometidos con el acompañamiento cercano de cada familia.',
    category: 'Equipo',
    image: equipoImg,
    alt: 'Fotografía grupal del equipo del Centro de Terapias Avanzar',
    aspectClass: 'aspect-square',
    authorized: true,
  },
];

/**
 * Videos verticales proporcionados por el cliente (478x850).
 * Permanecen desactivados (authorized: false) y fuera de /public hasta contar con autorización
 * expresa de las familias y validación de audio/datos personales.
 * Al habilitar un video:
 * 1. Exportar versión comprimida y sin audio (si aplica) en public/media/.
 * 2. Generar su portada optimizada en public/media/.
 * 3. Cambiar authorized a true.
 */
export const galleryVideos: GalleryVideoItem[] = [
  {
    id: 'video-presentacion-taller',
    mediaType: 'video',
    title: 'Actividad expresiva en taller',
    caption: 'Dinámica de expresión oral y confianza frente al grupo.',
    category: 'Talleres',
    src: '/media/video-01-silencio.mp4',
    posterSrc: '/media/video-01-poster.webp',
    width: 478,
    height: 850,
    muteAudio: true,
    authorized: false,
  },
  {
    id: 'video-taller-cocina',
    mediaType: 'video',
    title: 'Taller práctico colaborativo',
    caption: 'Experiencia sensorial y trabajo en equipo paso a paso.',
    category: 'Talleres',
    src: '/media/video-02-silencio.mp4',
    posterSrc: '/media/video-02-poster.webp',
    width: 478,
    height: 850,
    muteAudio: true,
    authorized: false,
  },
];
