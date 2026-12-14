
import { NavLink } from 'react-router-dom';
import './navbar.css';

function Navbar() {
  return (
    <nav className="navbar" aria-label="Navegación principal">
      <NavLink className="navbar__link" to="/">
        Inicio
      </NavLink>

      <NavLink className="navbar__link" to="/courses">
        Cursos
      </NavLink>

      <NavLink className="navbar__link" to="/about">
        Sobre el autor
      </NavLink>
    </nav>
  );
}

export default Navbar;
