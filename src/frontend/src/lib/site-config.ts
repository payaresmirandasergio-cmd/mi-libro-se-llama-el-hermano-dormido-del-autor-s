/**
 * Configuración del sitio que el autor puede editar.
 *
 * Deja los valores vacíos ("") hasta tener los enlaces reales.
 * La interfaz muestra avisos amables mientras falten.
 */

export const BOOK = {
  title: "¿Qué le digo a un muchacho dormido en la calle?",
  author: "Sergio Payares Miranda",
  country: "Colombia",
  coverImage: "/assets/generated/book-cover.dim_800x1200.png",
} as const;

/** Enlace de compra en Amazon. Vacío = "pronto". */
export const AMAZON_URL = "https://amzn.eu/d/0cdc4q97";

/** Número de WhatsApp en formato internacional, solo dígitos (ej. "573001234567"). Vacío = "pronto". */
export const WHATSAPP_NUMBER = "573207328858";

/** Mensaje inicial que se escribe en la conversación de WhatsApp. */
export const WHATSAPP_MESSAGE =
  "Hola Sergio, vi tu página del libro y me gustaría saber más.";

export interface VideoItem {
  /** Identificador del video de YouTube (la parte después de "v=" o "youtu.be/"). */
  youtubeId: string;
  title: string;
  description: string;
}

/** Lista de videos del autor. Vacía = "pronto habrá videos aquí". */
export const VIDEOS: VideoItem[] = [];

export const NAV_SECTIONS = [
  { id: "portada", label: "Portada" },
  { id: "videos", label: "Videos" },
  { id: "juego", label: "Juego" },
  { id: "contacto", label: "Contacto" },
] as const;

export type NavSectionId = (typeof NAV_SECTIONS)[number]["id"];
