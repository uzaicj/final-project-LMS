
import { Link, useLocation } from 'react-router-dom';
import './access-pending.css';

function AccessPending() {
  const location = useLocation();

  const isRegisterPage = location.pathname === '/register';

  const title = isRegisterPage
    ? 'Registro próximamente'
    : 'Inicio de sesión próximamente';

  const description = isRegisterPage
    ? 'Estamos preparando el registro de estudiantes. Muy pronto podrás crear tu cuenta y comenzar a aprender.'
    : 'Estamos preparando el acceso para estudiantes. Muy pronto podrás ingresar a tu espacio de aprendizaje.';

  return (
    <main className="access-pending">
      <div className="access-pending__content">
        <h1 className="access-pending__title">{title}</h1>

        <p className="access-pending__description">{description}</p>

        <Link className="access-pending__link" to="/courses">
          Explorar cursos
        </Link>
      </div>
    </main>
  );
}

export default AccessPending;
