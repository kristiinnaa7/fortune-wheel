import { useAppSelector } from '../../store/hooks';
import './PrizeHistory.scss';

const PrizeHistory = () => {
  const history = useAppSelector((s) => s.wheel.history);

  return (
    <aside className="prize-history">
      <h2 className="prize-history__title">Spin history</h2>
      {history.length === 0 ? (
        <p className="prize-history__empty">Spin the wheel to win your first coins.</p>
      ) : (
        <ul className="prize-history__list">
          {history.map((item) => (
            <li
              key={item.id}
              className={item.isJackpot ? 'prize-history__item prize-history__item--jackpot' : 'prize-history__item'}
            >
              <span>Spin {item.id}</span>
              <strong>+{item.coins}</strong>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
};

export default PrizeHistory;
