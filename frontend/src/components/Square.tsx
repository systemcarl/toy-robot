import Robot from './Robot';
import styles from './Square.module.css';

interface SquareProps {
  occupied?: boolean;
  direction?: [number, number];
  onClick?: () => void;
}

function Square({
  occupied = false,
  direction,
  onClick,
}: SquareProps) {
  return (
    <div className={styles.square} onClick={onClick}>
      { occupied && (<Robot direction={direction} />) }
    </div>
  );
}

export default Square;
