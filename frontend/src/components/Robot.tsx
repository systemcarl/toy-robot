import { useMemo } from 'react';
import styles from './Robot.module.css';

interface RobotProps {
  direction?: [number, number];
}

function Robot({ direction }: RobotProps) {
  // convert cartesian direction to angle (degrees)
  const angle = useMemo(
    () => -180 * Math.atan2(direction?.[1] ?? 1, direction?.[0] ?? 0) / Math.PI,
    [direction],
  );

  return (
    <div className={styles.tile}>
      <div id="ren-bot-a" className={styles.robot} />
      <div className={styles.direction}>
        <div
          className={styles.arrow}
          style={{ transform: `rotate(${angle}deg)` }}
        />
      </div>
    </div>
  );
}

export default Robot;
