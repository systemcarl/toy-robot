import { createContext } from 'react';
import type { Robot } from '@toy-robot/shared';

const GridContext = createContext({
  robot: null as Robot | null,
});

interface GridProviderProps {
  children: React.ReactNode;
}

export function GridProvider({ children }: GridProviderProps) {
  const robot: Robot = {
    position: [3, 2],
    direction: [1, 0],
  };

  return (
    <GridContext.Provider value={{ robot }}>
      { children }
    </GridContext.Provider>
  );
}

export default GridContext;
