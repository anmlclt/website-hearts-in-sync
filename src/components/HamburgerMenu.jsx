import { useState } from 'react';
import { Link } from 'react-router-dom';
import './HamburgerMenu.css';

export default function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      <div className="hamburger-menu">
        <button 
          className={`hamburger-button ${isOpen ? 'open' : ''}`}
          onClick={toggleMenu}
          aria-label="Menu"
          aria-expanded={isOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`menu-dropdown ${isOpen ? 'open' : ''}`}>
          <Link to="/terms" className="menu-link" onClick={closeMenu}>
            Terms of Service
          </Link>
          <Link to="/support" className="menu-link" onClick={closeMenu}>
            Support
          </Link>
          <Link to="/privacy" className="menu-link" onClick={closeMenu}>
            Privacy Policy
          </Link>
        </nav>
      </div>

      {/* Overlay to close menu when clicking outside */}
      {isOpen && (
        <div 
          className="menu-overlay" 
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
    </>
  );
}

