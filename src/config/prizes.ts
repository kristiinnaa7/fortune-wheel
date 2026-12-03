export interface Prize {
  id: string;
  label: string;
  coins: number;
  /** Relative chance of landing on this segment. */
  weight: number;
  isJackpot?: boolean;
}

/**
 * Order matches the slices in assets/wheel.png, clockwise starting at the
 * first slice to the right of the top line. The red slice is index 3,
 * so the jackpot sits there.
 */
export const PRIZES: Prize[] = [
  { id: 'p50', label: '50', coins: 50, weight: 18 },
  { id: 'p100', label: '100', coins: 100, weight: 14 },
  { id: 'p25', label: '25', coins: 25, weight: 20 },
  { id: 'jackpot', label: 'JACKPOT', coins: 1000, weight: 2, isJackpot: true },
  { id: 'p10', label: '10', coins: 10, weight: 22 },
  { id: 'p500', label: '500', coins: 500, weight: 4 },
  { id: 'p200', label: '200', coins: 200, weight: 8 },
  { id: 'p75', label: '75', coins: 75, weight: 16 },
];

export const SEGMENT_ANGLE = 360 / PRIZES.length;

/** Slice i spans i * angle to (i + 1) * angle, so its centre is half an angle further. */
export const segmentCenter = (index: number): number => index * SEGMENT_ANGLE + SEGMENT_ANGLE / 2;

/** Picks a segment index using the weights above. */
export const pickPrizeIndex = (): number => {
  const total = PRIZES.reduce((sum, p) => sum + p.weight, 0);
  let roll = Math.random() * total;
  for (let i = 0; i < PRIZES.length; i++) {
    roll -= PRIZES[i].weight;
    if (roll < 0) return i;
  }
  return PRIZES.length - 1;
};
