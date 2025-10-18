import Robot from './Robot';
import styles from './Square.module.css';

interface SquareProps {
  occupied?: boolean;
  direction?: [number, number];
}

function Square({
  occupied = false,
  direction,
}: SquareProps) {
  return (
    <div className={styles.square}>
      { occupied && (<Robot direction={direction} />) }
    </div>
  );
}

export default Square;
