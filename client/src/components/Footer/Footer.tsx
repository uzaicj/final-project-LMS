
import { Link } from 'react-router-dom';
import './footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__content">
          <div className="footer__info">
            <Link className="footer__brand" to="/">
              English LMS
            </Link>

            <p className="footer__description">
              Aprende inglés a tu ritmo.
            </p>
          </div>

          <nav
            className="footer__nav"
            aria-label="Navegación del pie de página"
          >
            <Link className="footer__nav-link" to="/">
              Inicio
            </Link>

            <Link className="footer__nav-link" to="/courses">
              Cursos
            </Link>

            <Link className="footer__nav-link" to="/about">
              Sobre el autor
            </Link>
          </nav>

          <p className="footer__copyright">
            © 2026 English LMS. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
