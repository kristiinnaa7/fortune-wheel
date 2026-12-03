import { CSSProperties, useMemo } from 'react';
import './CoinFountain.scss';

interface Props {
  count?: number;
}

/** Pure CSS coin burst. Each coin gets its own random trajectory through CSS variables. */
const CoinFountain = ({ count = 70 }: Props) => {
  const coins = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        style: {
          '--x': `${(Math.random() - 0.5) * Math.min(window.innerWidth, 900)}px`,
          '--peak': `${-(window.innerHeight * (0.45 + Math.random() * 0.45))}px`,
          '--size': `${22 + Math.random() * 18}px`,
          '--delay': `${Math.random() * 1.6}s`,
          '--dur': `${1.8 + Math.random() * 1}s`,
        } as CSSProperties,
      })),
    [count],
  );

  return (
    <div className="coin-fountain" aria-hidden="true">
      <div className="coin-fountain__origin">
        {coins.map((c) => (
          <span key={c.id} className="coin-fountain__coin" style={c.style} />
        ))}
      </div>
    </div>
  );
};

export default CoinFountain;
