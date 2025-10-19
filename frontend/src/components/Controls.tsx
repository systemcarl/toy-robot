import useGrid from '../hooks/useGrid';
import styles from './Controls.module.css';

function Controls() {
  const {
    move,
    left,
    right,
  } = useGrid();

  return (
    <div className={styles.row}>
      <button onClick={left}>Left</button>
      <button onClick={move}>Move</button>
      <button onClick={right}>Right</button>
    </div>
  );
}

export default Controls;
