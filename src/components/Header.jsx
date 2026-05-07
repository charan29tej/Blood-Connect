import { NavLink } from 'react-router-dom';
import { getTheme, saveTheme } from '../utils/storage';
import { useState, useEffect } from 'react';

export default function Header() {
  const [theme, setTheme] = useState(getTheme());

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  function toggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    saveTheme(next);
  }

  return (
    <header>
      <div className="app-wrapper">
        <div className="header-inner">

          {/* Logo */}
          <div className="logo">
            <div className="logo-icon">🩸</div>
            <div className="logo-wordmark"><span>Blood</span>Connect</div>
          </div>

          {/* Navigation */}
          <nav className="nav-tabs" role="navigation" aria-label="Main navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) => `nav-tab ${isActive ? 'active' : ''}`}
            >
              🏠 Dashboard
            </NavLink>
            <NavLink
              to="/register"
              className={({ isActive }) => `nav-tab ${isActive ? 'active' : ''}`}
            >
              ➕ Register
            </NavLink>
            <NavLink
              to="/admin"
              className={({ isActive }) => `nav-tab ${isActive ? 'active' : ''}`}
            >
              ⚙️ Admin
            </NavLink>
          </nav>

          {/* Theme Toggle */}
          <div className="header-controls">
            <button
              className="theme-toggle"
              id="theme-toggle"
              title="Toggle dark mode"
              aria-label="Toggle dark mode"
              onClick={toggleTheme}
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
