
import { Link } from 'react-router-dom';
import './notfound.css';

function NotFound() {
  return (
    <main className="notfound">
      <span className="notfound__code">404</span>

      <h1 className="notfound__title">
        Página no encontrada
      </h1>

      <p className="notfound__description">
        Lo sentimos, la página que buscas no existe o no está disponible.
      </p>

      <Link className="notfound__cta" to="/">
        Volver al inicio
      </Link>
    </main>
  );
}

export default NotFound;
