import { GridProvider } from './context/GridContext';
import Controls from './components/Controls';
import Grid from './components/Grid';
import styles from './App.module.css';

function App() {
  return (
    // wrap app in global grid context to share board state
    <GridProvider>
      <div className={styles.app}>
        <Grid />
        <Controls />
      </div>
    </GridProvider>
  );
}

export default App;
