import useGrid from '../hooks/useGrid';
import Square from './Square';
import styles from './Grid.module.css';

function Grid() {
  // define grid
  const width = 5;
  const height = 5;

  // use grid state to determine robot position
  const { robot } = useGrid();
  const position = robot?.position ?? [NaN, NaN]; // void position if no robot
  const direction = robot?.direction ?? [1, 0];

  // build grid with rows of squares; mark current square occupied with robot
  return (
    <div>
      { Array.from({ length: height }).map((_, i) => (
        <div key={`row-${i}`} className={styles.row}>
          { Array.from({ length: width }).map((_, j) => (
            <Square
              key={`square-${i}-${j}`}
              occupied={((j == position[0])
                && ((height - i - 1) == position[1]))}
              direction={direction}
            />
          )) }
        </div>
      )) }
    </div>
  );
}

export default Grid;
