import {
  createContext,
  useCallback,
  useEffect,
  useState,
} from 'react';
import type { Robot } from '@toy-robot/shared';
import { rotate, canPlace, canMove } from '@toy-robot/shared';
import { getLastRobot, placeRobot, moveRobot } from '../api/robot';

const GridContext = createContext({
  robot: null as Robot | null,
  place: (_: [number, number]) => {},
  move: () => {},
  left: () => {},
  right: () => {},
});

interface GridProviderProps {
  children: React.ReactNode;
}

export function GridProvider({ children }: GridProviderProps) {
  // track robot state
  // TODO: reduce robot state to decouple operations from current state
  //  (could be solved with queue)
  const [robot, setRobot] = useState<Robot | null> (null);

  const place = useCallback(async (position: [number, number]) => {
    if (robot && position.every((p, i) => (p === robot.position[i]))) return;
    const newRobot: Robot = { position, direction: [0, 1] };
    if (!canPlace(newRobot)) return;

    // attempt to update remote state
    const success = await placeRobot(newRobot);
    if (!success) return;
    // update local state only if successful
    setRobot(newRobot);
  }, [robot]);

  const move = useCallback(async () => {
    if (!robot) return;
    const position: [number, number] = [
      robot.position[0] + robot.direction[0],
      robot.position[1] + robot.direction[1],
    ];
    const newRobot: Robot = { ...robot, position };
    if (!canMove(robot, newRobot)) return;

    // attempt to update remote state
    const success = await moveRobot(newRobot);
    if (!success) return;
    // update local state only if successful
    setRobot(newRobot);
  }, [robot]);

  const turn = useCallback(async (angle: number) => {
    if (!robot) return;
    const newRobot: Robot = {
      ...robot,
      direction: rotate(robot.direction, angle),
    };
    if (!canPlace(newRobot)) return;

    // attempt to update remote state
    const success = await moveRobot(newRobot);
    if (!success) return;
    // update local state only if successful
    setRobot(newRobot);
  }, [robot]);

  const left = useCallback(() => turn(90), [turn]);
  const right = useCallback(() => turn(-90), [turn]);

  // load initial robot position
  useEffect(() => {
    async function load() {
      const initRobot = await getLastRobot();
      if (!initRobot) return;
      setRobot(initRobot);
    }
    load();
  }, []);

  // register keyboard arrow listeners
  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      switch (event.code) {
        case 'ArrowUp':
          move();
          break;
        case 'ArrowLeft':
          left();
          break;
        case 'ArrowRight':
          right();
          break;
        default: break;
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [move, left, right]);

  const context = {
    robot,
    place,
    move,
    left,
    right,
  };

  return (
    <GridContext.Provider value={context}>
      { children }
    </GridContext.Provider>
  );
}

export default GridContext;
