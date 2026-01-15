import './App.css';
import {Demo} from './Demo';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <Demo text="Hello World" variant="Light" />
        <div style={{ height: 16 }} />
        <Demo text="Hello Dark" variant="Dark" />
      </header>
    </div>
  );
}

export default App;
