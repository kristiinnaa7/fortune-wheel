import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { reset } from '../../store/wheelSlice';
import './ResetButton.scss';

const ResetButton = () => {
  const dispatch = useAppDispatch();
  const spinning = useAppSelector((s) => s.wheel.status === 'spinning');

  return (
    <button className="reset-button" disabled={spinning} onClick={() => dispatch(reset())}>
      Reset
    </button>
  );
};

export default ResetButton;
