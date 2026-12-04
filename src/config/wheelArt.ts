import jackpotImage from '../assets/jackpot.png';
import numbersSprite from '../assets/numbers-sprite.png';

export interface SpriteCrop {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** The number artwork lives in a single row, so labels crop it by pixel box. */
export const NUMBERS_SPRITE = {
  url: numbersSprite,
  width: 2178,
  height: 745,
} as const;

/**
 * Bounding boxes of each number in numbers-sprite.png. Keys match the
 * `label` values in config/prizes.ts.
 */
export const NUMBER_CROPS: Record<string, SpriteCrop> = {
  '10': { x: 25, y: 240, width: 256, height: 210 },
  '25': { x: 307, y: 233, width: 269, height: 218 },
  '50': { x: 595, y: 232, width: 286, height: 219 },
  '75': { x: 885, y: 237, width: 275, height: 210 },
  '100': { x: 1174, y: 230, width: 306, height: 220 },
  '200': { x: 1499, y: 237, width: 303, height: 210 },
  '500': { x: 1812, y: 232, width: 333, height: 220 },
};

/** Artwork for the jackpot slice, drawn as one wide image. */
export const JACKPOT_ART = {
  url: jackpotImage,
  width: 2176,
  height: 724,
} as const;
