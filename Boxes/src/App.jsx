import './App.scss';
import Grid from './Grid';
import degoya from './images/degoya.png';

function App() {
  return (
    <section>
      <Grid cellCount={10} image={degoya} />
    </section>
  );
}

export default App;
