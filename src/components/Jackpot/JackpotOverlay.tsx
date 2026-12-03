import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { dismissJackpot } from '../../store/wheelSlice';
import CoinFountain from './CoinFountain';
import './JackpotOverlay.scss';

const SHOW_MS = 5000;

const JackpotOverlay = () => {
  const dispatch = useAppDispatch();
  const active = useAppSelector((s) => s.wheel.jackpotActive);
  const prize = useAppSelector((s) => s.wheel.lastPrize);

  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(() => dispatch(dismissJackpot()), SHOW_MS);
    return () => clearTimeout(timer);
  }, [active, dispatch]);

  if (!active || !prize) return null;

  return (
    <div className="jackpot" role="alert" onClick={() => dispatch(dismissJackpot())}>
      <CoinFountain />
      {/* A Spine animation could be mounted here, see README. */}
      <div className="jackpot__banner">
        <h2 className="jackpot__title">Jackpot!</h2>
        <p className="jackpot__amount">+{prize.coins.toLocaleString()} coins</p>
      </div>
    </div>
  );
};

export default JackpotOverlay;
