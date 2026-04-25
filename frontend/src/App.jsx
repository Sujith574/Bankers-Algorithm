/**
 * Main App Component — manages page navigation between Input and Results
 */
import React, { useState } from 'react';
import Home from './pages/Home';
import Results from './pages/Results';
import './App.css';

function App() {
  // 'input' | 'results'
  const [page, setPage] = useState('input');
  const [simulationData, setSimulationData] = useState(null);

  const handleSimulationComplete = (data) => {
    setSimulationData(data);
    setPage('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setPage('input');
    setSimulationData(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="App">
      {page === 'input' && (
        <Home onSimulationComplete={handleSimulationComplete} />
      )}
      {page === 'results' && (
        <Results data={simulationData} onBack={handleBack} />
      )}
    </div>
  );
}

export default App;
