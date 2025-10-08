// src/components/Navigation.jsx
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu when clicking outside or on link
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuOpen && !event.target.closest('.nav-links') && !event.target.closest('.mobile-menu-btn')) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="nav">
      <Link 
        to="/" 
        className="nav-logo"
        onClick={closeMenu}
      >
        SOLAR EXPLORER
      </Link>
      
      <button 
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? '✕' : '☰'}
      </button>
      
      <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
        <Link to="/" className="nav-link" onClick={closeMenu}>Home</Link>
        <Link to="/solar-system" className="nav-link" onClick={closeMenu}>Solar System</Link>
        <Link to="/galaxy" className="nav-link" onClick={closeMenu}>Galaxy</Link>
        <Link to="/about" className="nav-link" onClick={closeMenu}>About</Link>
      </div>
    </nav>
  );
}