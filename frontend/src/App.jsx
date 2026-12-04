import { useState } from 'react';
import Login from './components/Login.jsx';
import Dashboard from './components/Dashboard.jsx';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Constructora UTN</h1>
      </header>
      
      {
        token ? (
          <Dashboard token={token} setToken={setToken}/>
        ) : (
          <Login setToken={setToken}/>
        )
      }
    </main>
  );
}

export default App;
