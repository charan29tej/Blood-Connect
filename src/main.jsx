import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Apply stored theme before first paint
const storedTheme = localStorage.getItem('bloodlink_theme') || 'light';
document.documentElement.setAttribute('data-theme', storedTheme);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
