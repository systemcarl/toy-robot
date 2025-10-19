import { useCallback } from 'react';
import useGrid from '../hooks/useGrid';
import Message from './Message';
import Square from './Square';
import styles from './Grid.module.css';

function Grid() {
  // define grid
  const width = 5;
  const height = 5;

  // use grid state to determine robot position
  const { robot, place } = useGrid();
  const position = robot?.position ?? [NaN, NaN]; // void position if no robot
  const direction = robot?.direction ?? [1, 0];

  const placeSquare = useCallback((p: [number, number]) => () => {
    place(p);
  }, [place]);

  const message =
    'Click to place the robot. Use the buttons or arrows to move.';

  // build grid with rows of squares; mark current square occupied with robot
  return (
    <>
      <Message message={message} />
      <div>
        { Array.from({ length: height }).map((_, i) => (
          <div key={`row-${i}`} className={styles.row}>
            { Array.from({ length: width }).map((_, j) => (
              <Square
                key={`square-${i}-${j}`}
                occupied={((j == position[0])
                  && ((height - i - 1) == position[1]))}
                direction={direction}
                onClick={placeSquare([j, (height - i - 1)])}
              />
            )) }
          </div>
        )) }
      </div>
    </>
  );
}

export default Grid;
