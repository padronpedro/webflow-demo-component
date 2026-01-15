import './App.css';
import {Demo} from './Demo';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <Demo title="Hello World" content="Content" />
        <div style={{ height: 16 }} />
        <Demo title="Hello Dark" content="Content" />
      </header>
    </div>
  );
}

export default App;
