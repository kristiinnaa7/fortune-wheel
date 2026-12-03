import { Prize, segmentCenter } from '../../config/prizes';
import { CENTER, LABEL_RADIUS } from '../../utils/geometry';

interface Props {
  prize: Prize;
  index: number;
}

/** Prize text drawn over one slice of the wheel image. */
const WheelLabel = ({ prize, index }: Props) => (
  // Rotating around the centre puts the text on the slice's centre line, reading outward.
  <g transform={`rotate(${segmentCenter(index)} ${CENTER} ${CENTER})`}>
    <text
      x={CENTER}
      y={CENTER - LABEL_RADIUS}
      textAnchor="middle"
      dominantBaseline="middle"
      className={prize.isJackpot ? 'wheel__label wheel__label--jackpot' : 'wheel__label'}
    >
      {prize.label}
    </text>
  </g>
);

export default WheelLabel;
