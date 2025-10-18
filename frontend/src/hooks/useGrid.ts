import { useContext } from 'react';
import GridContext from '../context/GridContext';

function useGrid() {
  // wrap context for simpler hook interface
  return useContext(GridContext);
}

export default useGrid;
