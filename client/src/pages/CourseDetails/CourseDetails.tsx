
import { Link, useParams } from 'react-router-dom';

import { courses } from '../../data/courses';

import './coursedetails.css';

function CourseDetails() {
  const { courseId } = useParams();

  const course = courses.find((course) => course._id === courseId);

  return (
    <section
      className="course-details"
      aria-labelledby="course-details-title"
    >
      {course ? (
        <>
          <img
            className="course-details__image"
            src={course.imageUrl}
            alt={`Portada del curso ${course.title}`}
          />

          <span className="course-details__level">
            {course.level}
          </span>

          <h1
            id="course-details-title"
            className="course-details__title"
          >
            {course.title}
          </h1>

          <p className="course-details__description">
            {course.description}
          </p>

          <div className="course-details__objectives">
            <h2 className="course-details__subtitle">
              Objetivos de aprendizaje
            </h2>

            <ul className="course-details__objectives-list">
              {course.objectives.map((objective, index) => (
                <li key={`${course._id}-objective-${index}`}>
                  {objective}
                </li>
              ))}
            </ul>
          </div>

          <div className="course-details__actions">
            <Link
              className="course-details__primary-link"
              to="/register"
            >
              Regístrate ahora
            </Link>

            <Link
              className="course-details__back-link"
              to="/courses"
            >
              Más cursos
            </Link>
          </div>
        </>
      ) : (
        <div className="course-details__not-found" role="status">
          <h1 id="course-details-title">
            Curso no encontrado
          </h1>

          <p>
            El curso que buscas no está disponible o el enlace no es válido.
          </p>

          <Link
            className="course-details__primary-link"
            to="/courses"
          >
            Volver al catálogo
          </Link>
        </div>
      )}
    </section>
  );
}

export default CourseDetails;
