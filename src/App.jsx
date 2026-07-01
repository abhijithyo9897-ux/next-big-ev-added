import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import './index.css';

const themes = ['slate', 'pastel', 'light-neon', 'dark-neon'];

function App() {
  const [themeIndex, setThemeIndex] = useState(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themes[themeIndex]);
  }, [themeIndex]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      document.documentElement.style.setProperty('--mouse-x', `${x}%`);
      document.documentElement.style.setProperty('--mouse-y', `${y}%`);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const toggleTheme = () => {
    setThemeIndex((prev) => (prev + 1) % themes.length);
  };

  return (
    <Router>
      <div className="app-container">
        <header className="header">
          <div className="logo-container" onClick={toggleTheme}>
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="var(--hex-fill)"
              stroke="var(--text-color)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
            </svg>
            <span style={{ marginLeft: '12px', fontWeight: 'bold', fontSize: '1.2rem' }}>Bharat NBT - Next Big EV</span>
          </div>
        </header>
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
