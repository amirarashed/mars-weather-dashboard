import 'materialize-css/dist/css/materialize.min.css';
import MarsWeather from './MarsWeather';

function App() {
  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #141e30, #243b55)',
        margin: 0
      }}
    >
      <MarsWeather />
    </div>
  );
}

export default App;