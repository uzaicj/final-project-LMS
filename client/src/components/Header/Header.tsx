
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";

import { useAuth } from "../../hooks/useAuth";

import "./header.css";
import Navbar from "../Navbar/Navbar";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, isLoading, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleLogout() {
    logout();
    closeMenu();
    navigate("/", { replace: true });
  }

  return (
    <header className="header">
      <div className="header__container">
        <Link
          className="header__brand"
          to="/"
          onClick={closeMenu}
        >
          English LMS
        </Link>

        <button
          type="button"
          className="header__toggle"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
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
          className={`header__menu ${menuOpen ? "header__menu--open" : ""}`}
        >
          <Navbar onNavigate={closeMenu} />

          <div className="header__actions">
            {isLoading ? null : isAuthenticated ? (
              <>
                <NavLink
                  className={({ isActive }) =>
                    `header__action ${isActive ? "active" : ""}`
                  }
                  to="/dashboard"
                  onClick={closeMenu}
                >
                  Dashboard
                </NavLink>

                <NavLink
                  className={({ isActive }) =>
                    `header__action ${isActive ? "active" : ""}`
                  }
                  to="/profile"
                  onClick={closeMenu}
                >
                  Perfil
                </NavLink>

                <button
                  type="button"
                  className="header__action header__action--button"
                  onClick={handleLogout}
                >
                  Cerrar sesión
                </button>
              </>
            ) : (
              <>
                <Link
                  className="header__action"
                  to="/login"
                  onClick={closeMenu}
                >
                  Iniciar sesión
                </Link>

                <Link
                  className="header__action header__action--primary"
                  to="/register"
                  onClick={closeMenu}
                >
                  Registrarse
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
