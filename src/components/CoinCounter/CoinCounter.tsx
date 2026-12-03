import { useAppSelector } from '../../store/hooks';
import './CoinCounter.scss';

const CoinCounter = () => {
  const coins = useAppSelector((s) => s.wheel.coins);

  return (
    <div className="coin-counter">
      <span className="coin-counter__icon" aria-hidden="true" />
      {/* key restarts the bump animation every time the total changes */}
      <span key={coins} className="coin-counter__value" aria-live="polite">
        {coins.toLocaleString()}
      </span>
      <span className="coin-counter__unit">coins</span>
    </div>
  );
};

export default CoinCounter;
