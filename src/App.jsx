import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [theme, setTheme] = useState('light');

  // Initialize theme from localStorage or default
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const initialTheme = savedTheme || 'light';
    setTheme(initialTheme);
    document.documentElement.setAttribute('data-theme', initialTheme);
    document.body.className = initialTheme;
  }, []);

  // Apply theme changes
  const applyTheme = (newTheme) => {
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    document.body.className = newTheme;
    localStorage.setItem('theme', newTheme);
  };

  // Toggle theme with button
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
  };

  // Switch theme with checkbox
  const switchTheme = (e) => {
    const newTheme = e.target.checked ? 'dark' : 'light';
    applyTheme(newTheme);
  };

  return (
    <div className="app">
      <h1>Theme Toggler</h1>
      <button className="theme-toggle-btn" onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>
      <label className="switch">
        <input
          type="checkbox"
          onChange={switchTheme}
          checked={theme === 'dark'}
        />
        <span className="slider round"></span>
      </label>
    </div>
  );
}

export default App;