
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import api from '../../services/api';
import Exercise from '../../components/Exercise/Exercise';
import type { LessonData } from '../../types/lesson';

import './lesson.css';

const contentTypeLabels = {
  text: 'Contenido',
  vocabulary: 'Vocabulario',
  example: 'Ejemplo',
};

function Lesson() {
  const { lessonId } = useParams();

  const [lesson, setLesson] = useState<LessonData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isActive = true;

    const fetchLesson = async () => {
      if (!lessonId) {
        setError('El identificador de la lección no es válido.');
        setIsLoading(false);
        return;
      }

      try {
        const response = await api.request<{ lesson: LessonData }>(
          `/lessons/${lessonId}`,
        );

        if (isActive) {
          setLesson(response.lesson);
        }
      } catch (error) {
        if (isActive) {
          setError(
            error instanceof Error
              ? error.message
              : 'No fue posible cargar la lección.',
          );
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    void fetchLesson();

    return () => {
      isActive = false;
    };
  }, [lessonId]);

  if (isLoading) {
    return (
      <main className="lesson">
        <p role="status">Cargando lección...</p>
      </main>
    );
  }

  if (error || !lesson) {
    return (
      <main className="lesson">
        <div className="lesson__message" role="alert">
          <h1>No se pudo cargar la lección</h1>
          <p>{error || 'La lección solicitada no está disponible.'}</p>

          <Link className="lesson__back-link" to="/courses">
            Volver a los cursos
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="lesson">
      <header className="lesson__header">
        <Link className="lesson__back-link" to="/courses">
          Volver a los cursos
        </Link>

        <span className="lesson__number">
          Lección {lesson.order}
        </span>

        <h1 className="lesson__title">{lesson.title}</h1>

        <p className="lesson__description">{lesson.description}</p>
      </header>

      <section
        className="lesson__content"
        aria-labelledby="lesson-content-title"
      >
        <h2 id="lesson-content-title" className="lesson__section-title">
          Aprende
        </h2>

        {lesson.content.map((section, index) => (
          <article
            className="lesson__content-section"
            key={`${lesson._id}-content-${index}`}
          >
            <h3 className="lesson__content-heading">
              {contentTypeLabels[section.type]}
            </h3>

            <p className="lesson__content-text">{section.content}</p>
          </article>
        ))}
      </section>

      <section
        className="lesson__exercises"
        aria-labelledby="lesson-exercises-title"
      >
        <h2 id="lesson-exercises-title" className="lesson__section-title">
          Practica lo aprendido
        </h2>

        <p className="lesson__exercises-description">
          Lee cada pregunta y selecciona la respuesta que consideres correcta.
        </p>

        {lesson.exercises?.length > 0 ? (
          <div className="lesson__exercises-list">
            {lesson.exercises.map((exercise) => (
              <Exercise
                key={exercise.order}
                exercise={exercise}
              />
            ))}
          </div>
        ) : (
          <p>Esta lección todavía no tiene ejercicios disponibles.</p>
        )}
      </section>
    </main>
  );
}

export default Lesson;
