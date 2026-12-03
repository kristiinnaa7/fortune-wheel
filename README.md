# Fortune Wheel

React + TypeScript + Redux Toolkit + SCSS (Vite).

```bash
npm install
npm run dev
```

## Structure

```
src/
  config/prizes.ts          prize list, weights, weighted random pick
  store/wheelSlice.ts       all state: rotation, coins, history, jackpot flag
  components/
    Wheel/                  Wheel (rotor + image), WheelLabel, Pointer
    SpinButton/             dispatches spin()
    CoinCounter/            shows the running total
    PrizeHistory/           last few results
    Jackpot/                JackpotOverlay + CoinFountain
  utils/geometry.ts         wheel size and label radius
  assets/wheel.png          wheel artwork (8 slices)
```

## Flow

1. `spin()` picks the winning segment up front (weighted) and adds to the wheel's total rotation.
2. CSS animates the rotor. When the transition ends, `finishSpin()` adds the prize to `coins`.
3. If the prize has `isJackpot: true`, `jackpotActive` becomes true and `JackpotOverlay` shows the coin fountain for 5 seconds (click to dismiss).

Prizes in `config/prizes.ts` must follow the slice order of `assets/wheel.png` (clockwise from the first slice right of the top line). If you swap the image for one with a different slice count, add or remove prizes to match and update `WHEEL_SIZE` in `utils/geometry.ts`.

## Adding a Spine animation

Install the Spine web player: `npm i @esotericsoftware/spine-player`.
Create `components/Jackpot/SpineJackpot.tsx` that mounts a `SpinePlayer` in a `useEffect` (with `jsonUrl`, `atlasUrl`, `animation`, `alpha: true`, `backgroundColor: '#00000000'`) and disposes it on unmount. Put your exported files in `public/spine/`, then render the component in `JackpotOverlay.tsx` where the comment is. Redux and the rest of the app stay unchanged.
# fortune-wheel
