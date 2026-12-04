import { Prize, segmentCenter } from '../../config/prizes';
import { JACKPOT_ART, NUMBER_CROPS, NUMBERS_SPRITE } from '../../config/wheelArt';
import { CENTER, LABEL_RADIUS } from '../../utils/geometry';

interface Props {
  prize: Prize;
  index: number;
}

/** Height of a number image in SVG units. */
const NUMBER_HEIGHT = 58;
/**
 * The jackpot artwork is a wide logo, so it is turned a quarter turn to run
 * along the slice (radially) instead of spilling across its neighbours.
 */
const JACKPOT_LENGTH = 170;
/** Distance from the wheel centre to the middle of the turned jackpot logo. */
const JACKPOT_RADIUS = 170;

/** Prize artwork drawn over one slice of the wheel image. */
const WheelLabel = ({ prize, index }: Props) => {
  // Rotating around the centre puts the artwork on the slice's centre line, reading outward.
  const transform = `rotate(${segmentCenter(index)} ${CENTER} ${CENTER})`;
  const top = CENTER - LABEL_RADIUS;

  if (prize.isJackpot) {
    const thickness = (JACKPOT_ART.height / JACKPOT_ART.width) * JACKPOT_LENGTH;
    const cx = CENTER;
    const cy = CENTER - JACKPOT_RADIUS;
    return (
      <g transform={transform}>
        <g transform={`rotate(-90 ${cx} ${cy})`}>
          <image
            href={JACKPOT_ART.url}
            x={cx - JACKPOT_LENGTH / 2}
            y={cy - thickness / 2}
            width={JACKPOT_LENGTH}
            height={thickness}
          />
        </g>
      </g>
    );
  }

  const crop = NUMBER_CROPS[prize.label];
  if (!crop) return null;

  const height = NUMBER_HEIGHT;
  const width = (crop.width / crop.height) * height;

  return (
    <g transform={transform}>
      {/* The nested viewBox crops this number out of the sprite sheet. */}
      <svg
        x={CENTER - width / 2}
        y={top - height / 2}
        width={width}
        height={height}
        viewBox={`${crop.x} ${crop.y} ${crop.width} ${crop.height}`}
      >
        <image href={NUMBERS_SPRITE.url} width={NUMBERS_SPRITE.width} height={NUMBERS_SPRITE.height} />
      </svg>
    </g>
  );
};

export default WheelLabel;
