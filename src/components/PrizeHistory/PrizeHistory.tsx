import { useAppSelector } from '../../store/hooks';
import './PrizeHistory.scss';

const PrizeHistory = () => {
  const history = useAppSelector((s) => s.wheel.history);

  if (history.length === 0) {
    return <p className="prize-history__empty">Spin the wheel to win your first coins.</p>;
  }

  return (
    <ul className="prize-history">
      {history.map((item) => (
        <li key={item.id} className={item.isJackpot ? 'prize-history__item prize-history__item--jackpot' : 'prize-history__item'}>
          <span>Spin {item.id}</span>
          <strong>+{item.coins}</strong>
        </li>
      ))}
    </ul>
  );
};

export default PrizeHistory;
