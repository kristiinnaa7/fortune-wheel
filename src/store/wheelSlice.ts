import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PRIZES, SEGMENT_ANGLE, Prize, pickPrizeIndex, segmentCenter } from '../config/prizes';

const FULL_TURNS = 6;
const MAX_HISTORY = 6;

export interface SpinRecord {
  id: number;
  label: string;
  coins: number;
  isJackpot: boolean;
}

interface WheelState {
  status: 'idle' | 'spinning';
  /** Total rotation in degrees. Only ever grows, so the CSS transition always spins forward. */
  rotation: number;
  targetIndex: number | null;
  coins: number;
  spins: number;
  lastPrize: Prize | null;
  history: SpinRecord[];
  jackpotActive: boolean;
}

const initialState: WheelState = {
  status: 'idle',
  rotation: 0,
  targetIndex: null,
  coins: 0,
  spins: 0,
  lastPrize: null,
  history: [],
  jackpotActive: false,
};

const wheelSlice = createSlice({
  name: 'wheel',
  initialState,
  reducers: {
    spin: {
      // Randomness lives in `prepare` so the reducer itself stays pure.
      prepare: () => ({
        payload: {
          index: pickPrizeIndex(),
          // Random offset inside the segment so the pointer doesn't always hit the exact middle.
          jitter: (Math.random() - 0.5) * SEGMENT_ANGLE * 0.7,
        },
      }),
      reducer(state, action: PayloadAction<{ index: number; jitter: number }>) {
        if (state.status === 'spinning') return;
        const { index, jitter } = action.payload;
        const current = ((state.rotation % 360) + 360) % 360;
        const target = (720 - segmentCenter(index) - jitter) % 360;
        const delta = (target - current + 360) % 360;

        state.rotation += FULL_TURNS * 360 + delta;
        state.targetIndex = index;
        state.status = 'spinning';
        state.jackpotActive = false;
      },
    },
    /** Dispatched when the wheel stops turning. Adds the prize to the total. */
    finishSpin(state) {
      if (state.status !== 'spinning' || state.targetIndex === null) return;
      const prize = PRIZES[state.targetIndex];

      state.coins += prize.coins;
      state.spins += 1;
      state.lastPrize = prize;
      state.history.unshift({
        id: state.spins,
        label: prize.label,
        coins: prize.coins,
        isJackpot: !!prize.isJackpot,
      });
      state.history = state.history.slice(0, MAX_HISTORY);
      state.jackpotActive = !!prize.isJackpot;
      state.status = 'idle';
    },
    dismissJackpot(state) {
      state.jackpotActive = false;
    },
    /** Clears the score and history and returns the wheel to its starting position. */
    reset(state) {
      state.status = 'idle';
      state.rotation = 0;
      state.targetIndex = null;
      state.coins = 0;
      state.spins = 0;
      state.lastPrize = null;
      state.history = [];
      state.jackpotActive = false;
    },
  },
});

export const { spin, finishSpin, dismissJackpot, reset } = wheelSlice.actions;
export default wheelSlice.reducer;
