import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AnnualSummary } from './pages/AnnualSummary';
import { SummonerSearch } from './pages/SummonerSearch';
import { AISuggestPage } from './pages/AISuggestPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        {/* 顶部简易导航 */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur border-b border-white/10">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4 text-sm">
            <Link to="/" className="hover:underline">年度总结</Link>
            <Link to="/summoner" className="hover:underline">召唤师查询</Link>
            <Link to="/ai" className="hover:underline">AI 建议</Link>
          </div>
        </nav>

        <div className="pt-14">
          <Routes>
            <Route path="/" element={<AnnualSummary />} />
            <Route path="/annual-summary" element={<AnnualSummary />} />
            <Route path="/summoner" element={<SummonerSearch />} />
            <Route path="/ai" element={<AISuggestPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;