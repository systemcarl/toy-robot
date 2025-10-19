import { createContext, useCallback, useEffect, useReducer } from 'react';
import type { Robot } from '@toy-robot/shared';
import { rotate, canPlace } from '@toy-robot/shared';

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
  // inject operations into state reducer to remove direct state dependency
  const [robot, updateRobot] = useReducer((
    prev: Robot | null,
    patch: (prev: Robot | null) => Robot | null,
  ) => patch(prev), null);

  const place = useCallback((position: [number, number]) => {
    updateRobot((prev) => {
      // invalidate placement to current position
      if (prev && position.every((p, i) => (p === prev.position[i]))) {
        return prev;
      }
      // client validate new position
      if (!canPlace(position)) return prev;
      return { ...prev, position, direction: [0, 1] };
    });
  }, []);

  const move = useCallback(() => {
    updateRobot((prev) => {
      if (!prev) return null;
      const position: [number, number] = [
        prev.position[0] + prev.direction[0],
        prev.position[1] + prev.direction[1],
      ];
      // client validate new position
      if (!canPlace(position)) return prev;
      return { ...prev, position };
    });
  }, []);

  const turn = useCallback((angle: number) => {
    updateRobot((prev) => {
      if (!prev) return null;
      return { ...prev, direction: rotate(prev.direction, angle) };
    });
  }, []);

  const left = useCallback(() => turn(90), [turn]);
  const right = useCallback(() => turn(-90), [turn]);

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
