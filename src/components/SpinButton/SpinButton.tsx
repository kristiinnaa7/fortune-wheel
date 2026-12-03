import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { spin } from '../../store/wheelSlice';
import './SpinButton.scss';

const SpinButton = () => {
  const dispatch = useAppDispatch();
  const spinning = useAppSelector((s) => s.wheel.status === 'spinning');

  return (
    <button className="spin-button" disabled={spinning} onClick={() => dispatch(spin())}>
      {spinning ? 'Spinning…' : 'Spin the wheel'}
    </button>
  );
};

export default SpinButton;
