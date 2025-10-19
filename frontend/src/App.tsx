import Controls from './components/Controls';
import Grid from './components/Grid';
import { GridProvider } from './context/GridContext';

function App() {
  return (
    // wrap app in global grid context to share board state
    <GridProvider>
      <Grid />
      <Controls />
    </GridProvider>
  );
}

export default App;
