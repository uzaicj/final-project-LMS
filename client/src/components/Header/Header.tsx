
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

import './header.css';
import Navbar from '../Navbar/Navbar';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <header className="header">
      <div className="header__container">
        <Link className="header__brand" to="/">
          English LMS
        </Link>

        <button
          type="button"
          className="header__toggle"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="header-menu"
          onClick={() => setMenuOpen((previousState) => !previousState)}
        >
          {menuOpen ? (
            <X size={24} strokeWidth={2} aria-hidden="true" />
          ) : (
            <Menu size={24} strokeWidth={2} aria-hidden="true" />
          )}
        </button>

        <div
          id="header-menu"
          className={`header__menu ${menuOpen ? 'header__menu--open' : ''}`}
        >
          <Navbar />

          <div className="header__actions">
            <Link className="header__action" to="/login">
              Iniciar sesión
            </Link>

            <Link
              className="header__action header__action--primary"
              to="/register"
            >
              Registrarse
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
