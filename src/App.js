import React from 'react';
import Welcome from './components/Welcome';
import './styles.css'; // We'll create this later, but for now we can leave it as is or create an empty file.

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <Welcome />
      </header>
    </div>
  );
}

export default App;