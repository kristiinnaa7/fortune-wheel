import type { TransitionEvent } from 'react';
import { PRIZES } from '../../config/prizes';
import { CENTER, WHEEL_SIZE } from '../../utils/geometry';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { finishSpin } from '../../store/wheelSlice';
import wheelImage from '../../assets/wheel.png';
import WheelLabel from './WheelLabel';
import Pointer from './Pointer';
import './Wheel.scss';

const Wheel = () => {
  const dispatch = useAppDispatch();
  const rotation = useAppSelector((s) => s.wheel.rotation);
  const spinning = useAppSelector((s) => s.wheel.status === 'spinning');

  const handleTransitionEnd = (e: TransitionEvent<HTMLDivElement>) => {
    // Ignore bubbling transitions from child elements.
    if (e.target === e.currentTarget && e.propertyName === 'transform') {
      dispatch(finishSpin());
    }
  };

  return (
    <div className="wheel">
      <Pointer />
      <div
        className={spinning ? 'wheel__rotor wheel__rotor--spinning' : 'wheel__rotor'}
        style={{ transform: `rotate(${rotation}deg)` }}
        onTransitionEnd={handleTransitionEnd}
      >
        <svg viewBox={`0 0 ${WHEEL_SIZE} ${WHEEL_SIZE}`} role="img" aria-label="Fortune wheel">
          <image href={wheelImage} width={WHEEL_SIZE} height={WHEEL_SIZE} />
          {PRIZES.map((prize, i) => (
            <WheelLabel key={prize.id} prize={prize} index={i} />
          ))}
          <circle cx={CENTER} cy={CENTER} r={30} fill="#ffd23f" stroke="#b3261e" strokeWidth={6} />
          <circle cx={CENTER} cy={CENTER} r={9} fill="#b3261e" />
        </svg>
      </div>
    </div>
  );
};

export default Wheel;
