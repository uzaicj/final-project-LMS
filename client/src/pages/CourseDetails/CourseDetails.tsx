import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import api from "../../services/api";
import type { CourseDetailsData } from "../../types/course";

import "./coursedetails.css";

function CourseDetails() {
  const { courseId } = useParams();

  const [course, setCourse] = useState<CourseDetailsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    const fetchCourse = async () => {
      if (!courseId) {
        setError("El identificador del curso no es válido.");
        setIsLoading(false);
        return;
      }

      try {
        const response = await api.request<{ course: CourseDetailsData }>(
          `/courses/${courseId}`,
        );

        if (isActive) {
          setCourse(response.course);
        }
      } catch (error) {
        if (isActive) {
          setError(
            error instanceof Error
              ? error.message
              : "No fue posible cargar el curso.",
          );
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    void fetchCourse();

    return () => {
      isActive = false;
    };
  }, [courseId]);

  return (
    <section className="course-details" aria-labelledby="course-details-title">
      {isLoading ? (
        <p role="status">Cargando información del curso...</p>
      ) : error ? (
        <div className="course-details__not-found" role="alert">
          <h1 id="course-details-title">No se pudo cargar el curso</h1>

          <p>{error}</p>

          <Link className="course-details__primary-link" to="/courses">
            Volver al catálogo
          </Link>
        </div>
      ) : course ? (
        <>
          <img
            className="course-details__image"
            src={course.imageUrl}
            alt={`Portada del curso ${course.title}`}
          />

          <span className="course-details__level">{course.level}</span>

          <h1 id="course-details-title" className="course-details__title">
            {course.title}
          </h1>

          <p className="course-details__description">{course.description}</p>

          <div className="course-details__objectives">
            <h2 className="course-details__subtitle">
              Objetivos de aprendizaje
            </h2>

            <ul className="course-details__objectives-list">
              {course.objectives.map((objective, index) => (
                <li key={`${course._id}-objective-${index}`}>{objective}</li>
              ))}
            </ul>
          </div>

          <div className="course-details__lessons">
            <h2 className="course-details__subtitle">Contenido del curso</h2>

            {course.lessons.length > 0 ? (
              <ol>
                {course.lessons.map((lesson) => (
                  <li key={lesson._id}>
                    <h3>{lesson.title}</h3>
                    <p>{lesson.description}</p>

                    <Link
                      className="course-details__back-link"
                      to={`/lessons/${lesson._id}`}
                    >
                      Comenzar lección
                    </Link>
                  </li>
                ))}
              </ol>
            ) : (
              <p>Este curso todavía no tiene lecciones disponibles.</p>
            )}
          </div>

          <div className="course-details__actions">
            <Link className="course-details__primary-link" to="/register">
              Regístrate ahora
            </Link>

            <Link className="course-details__back-link" to="/courses">
              Más cursos
            </Link>
          </div>
        </>
      ) : (
        <div className="course-details__not-found" role="status">
          <h1 id="course-details-title">Curso no encontrado</h1>

          <p>
            El curso que buscas no está disponible o el enlace no es válido.
          </p>

          <Link className="course-details__primary-link" to="/courses">
            Volver al catálogo
          </Link>
        </div>
      )}
    </section>
  );
}

export default CourseDetails;
