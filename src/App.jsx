import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import { ConstructionStatus } from './components/ConstructionStatus.jsx';

export default function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="app-shell">
      <div className="bg-glow bg-glow-bottom-left" aria-hidden="true" />
      <div className="bg-glow bg-glow-top-right" aria-hidden="true" />

      <button
        type="button"
        className="theme-toggle-btn"
        onClick={toggleTheme}
        aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
        title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
      >
        {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
      </button>

      <main className="main-content">
        <ConstructionStatus />
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <span>Corporación Universitaria Empresarial de Salamanca</span>
          <span className="footer-status">Gestión Documental · En construcción</span>
        </div>
      </footer>
    </div>
  );
}
