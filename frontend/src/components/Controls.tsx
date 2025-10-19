import { useCallback, useEffect, useState } from 'react';
import useGrid from '../hooks/useGrid';
import Message from './Message';
import styles from './Controls.module.css';

function Controls() {
  const {
    robot,
    move,
    left,
    right,
  } = useGrid();

  const [message, setMessage] = useState('');

  const report = useCallback(() => {
    if (!robot) {
      setMessage('The robot has not yet been placed!');
      return;
    }

    const x = robot.position[0];
    const y = robot.position[1];
    let dir = JSON.stringify(robot.direction);
    switch (dir) {
      case '[0,1]':
        dir = 'North';
        break;
      case '[1,0]':
        dir = 'East';
        break;
      case '[0,-1]':
        dir = 'South';
        break;
      case '[-1,0]':
        dir = 'West';
        break;
      default: break;
    }
    setMessage(`The robot is at coordinates (${x}, ${y}), facing ${dir}.`);
  }, [robot]);

  // void report message if robot state changes
  useEffect(() => { setMessage(''); }, [robot]);

  return (
    <>
      <div className={styles.row}>
        <button className={styles.primary} onClick={left}>Left</button>
        <button className={styles.primary} onClick={move}>Move</button>
        <button className={styles.primary} onClick={right}>Right</button>
      </div>
      <div className={styles.row}>
        <button className={styles.secondary} onClick={report}>Report</button>
      </div>
      { !!message && (<Message message={message} />) }
    </>
  );
}

export default Controls;
