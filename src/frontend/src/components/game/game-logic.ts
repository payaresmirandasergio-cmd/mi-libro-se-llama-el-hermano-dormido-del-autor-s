export type GameStatus = "idle" | "playing" | "paused" | "won" | "lost";

export type ObjectId = "biblia" | "ofrenda" | "celular";

export interface GameObject {
  id: ObjectId;
  label: string;
  emoji: string;
  /** Posición horizontal en porcentaje sobre la banca. */
  left: number;
  /** Posición vertical en porcentaje sobre la escena. */
  top: number;
}

export const GAME_OBJECTS: GameObject[] = [
  { id: "biblia", label: "Biblia", emoji: "📖", left: 20, top: 74 },
  { id: "ofrenda", label: "Ofrenda", emoji: "✉️", left: 50, top: 74 },
  { id: "celular", label: "Celular", emoji: "📱", left: 80, top: 74 },
];

export const TOTAL_OBJECTS = GAME_OBJECTS.length;

/** Tiempo mínimo entre toques seguros, en milisegundos. Baja con cada nivel. */
export function safeGapMs(level: number): number {
  return Math.max(420, 1150 - (level - 1) * 110);
}

/** Amplitud del balanceo del hermano, en píxeles. Sube con cada nivel. */
export function swayPx(level: number): number {
  return Math.min(26, 6 + (level - 1) * 3);
}

/** Duración del balanceo, en segundos. Baja con cada nivel (más rápido). */
export function swaySeconds(level: number): number {
  return Math.max(1.6, 4.2 - (level - 1) * 0.35);
}

export const LEVEL_STORAGE_KEY = "hermano-dormido-nivel";
