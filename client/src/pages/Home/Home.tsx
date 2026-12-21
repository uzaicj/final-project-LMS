
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import api from '../../services/api';
import CourseCard from '../../components/CourseCard/CourseCard';
import VocabularySearch from '../../components/VocabularySearch/VocabularySearch';
import type { Course } from '../../types/course';

import './home.css';

function Home() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isActive = true;

    const fetchCourses = async () => {
      try {
        const response = await api.request<{ courses: Course[] }>('/courses');

        if (isActive) {
          setCourses(response.courses.slice(0, 2));
        }
      } catch (error) {
        if (isActive) {
          setError(
            error instanceof Error
              ? error.message
              : 'No fue posible cargar los cursos.',
          );
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    void fetchCourses();

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <main className="home">
      {/* Sección principal */}
      <section className="home__hero">
        <div className="home__container">
          <h1 className="home__title">Bienvenido a English LMS</h1>

          <p className="home__description">
            Aprende inglés de manera efectiva, flexible y a tu propio ritmo.
          </p>

          <Link className="home__button" to="/courses">
            Explorar nuestros cursos
          </Link>
        </div>
      </section>

      {/* Sección de beneficios */}
      <section className="home__benefits">
        <div className="home__container">
          <h2 className="home__section-title">
            ¿Por qué aprender con English LMS?
          </h2>

          <div className="home__benefits-grid">
            <article className="home__benefit">
              <h3 className="home__benefit-title">
                Aprende inglés de manera efectiva
              </h3>

              <p className="home__benefit-description">
                Nuestra plataforma ofrece cursos organizados, ejercicios
                prácticos y recursos para mejorar tus habilidades en inglés.
              </p>
            </article>

            <article className="home__benefit">
              <h3 className="home__benefit-title">Flexibilidad y comodidad</h3>

              <p className="home__benefit-description">
                Accede a nuestros cursos desde cualquier lugar y en cualquier
                momento. Aprende a tu propio ritmo y ajusta tu horario de
                estudio según tus necesidades.
              </p>
            </article>

            <article className="home__benefit">
              <h3 className="home__benefit-title">
                Un camino de aprendizaje guiado
              </h3>

              <p className="home__benefit-description">
                Avanza paso a paso con cursos organizados, objetivos claros y
                actividades prácticas. Encuentra una ruta de aprendizaje que te
                permita desarrollar tus habilidades en inglés y reconocer tus
                avances.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Buscador de vocabulario */}
      <VocabularySearch />

      {/* Sección de cursos destacados */}
      <section className="home__courses">
        <div className="home__container">
          <h2 className="home__section-title">Explora nuestros cursos</h2>

          <p className="home__courses-description">
            Descubre cursos diseñados para ayudarte a desarrollar tus
            habilidades en inglés.
          </p>

          {isLoading ? (
            <p role="status">Cargando cursos...</p>
          ) : error ? (
            <p role="alert">{error}</p>
          ) : (
            <div className="home__courses-grid">
              {courses.map((course) => (
                <CourseCard key={course._id} course={course} />
              ))}
            </div>
          )}

          <Link className="home__courses-link" to="/courses">
            Ver todos los cursos
          </Link>
        </div>
      </section>

      {/* Sección de llamada a la acción */}
      <section className="home__cta">
        <div className="home__container">
          <h2 className="home__cta-title">¡Comienza tu aprendizaje hoy!</h2>

          <p className="home__cta-description">
            Explora nuestros cursos y encuentra el camino adecuado para
            desarrollar tus habilidades en inglés.
          </p>

          <Link className="home__cta-button" to="/courses">
            Explorar cursos
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
