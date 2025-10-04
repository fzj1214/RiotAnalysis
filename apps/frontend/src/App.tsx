import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnnualSummary } from './pages/AnnualSummary';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<AnnualSummary />} />
          <Route path="/annual-summary" element={<AnnualSummary />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;