
import { NavLink } from "react-router-dom";

import "./navbar.css";

interface NavbarProps {
  onNavigate: () => void;
}

function Navbar({ onNavigate }: NavbarProps) {
  return (
    <nav className="navbar" aria-label="Navegación principal">
      <NavLink
        className="navbar__link"
        to="/"
        onClick={onNavigate}
      >
        Inicio
      </NavLink>

      <NavLink
        className="navbar__link"
        to="/courses"
        onClick={onNavigate}
      >
        Cursos
      </NavLink>

      <NavLink
        className="navbar__link"
        to="/about"
        onClick={onNavigate}
      >
        Sobre el autor
      </NavLink>
    </nav>
  );
}

export default Navbar;
