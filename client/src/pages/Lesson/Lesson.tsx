
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import api from '../../services/api';
import Exercise from '../../components/Exercise/Exercise';
import type {
  ExerciseResult,
  LessonAnswer,
  LessonData,
  SubmitAttemptResponse,
} from '../../types/lesson';

import './lesson.css';

const contentTypeLabels = {
  text: 'Contenido',
  vocabulary: 'Vocabulario',
  example: 'Ejemplo',
};

function Lesson() {
  const { lessonId } = useParams();

  const [lesson, setLesson] = useState<LessonData | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [result, setResult] = useState<ExerciseResult | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [error, setError] = useState('');
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    let isActive = true;

    const fetchLesson = async () => {
      setIsLoading(true);
      setError('');
      setSubmitError('');
      setLesson(null);
      setAnswers({});
      setResult(null);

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

  const handleAnswerChange = (
    order: number,
    selectedAnswer: number,
  ) => {
    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [order]: selectedAnswer,
    }));

    setResult(null);
    setSubmitError('');
  };

  const handleSubmit = async () => {
    if (!lesson || !lessonId || isSubmitting) {
      return;
    }

    const submittedAnswers: LessonAnswer[] = lesson.exercises.flatMap(
      (exercise) => {
        const selectedAnswer = answers[exercise.order];

        return selectedAnswer === undefined
          ? []
          : [{ order: exercise.order, selectedAnswer }];
      },
    );

    if (submittedAnswers.length !== lesson.exercises.length) {
      setSubmitError('Responde todas las preguntas antes de evaluar.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');
    setResult(null);

    try {
      const response = await api.request<SubmitAttemptResponse>(
        '/progress/attempts',
        {
          method: 'POST',
          body: JSON.stringify({
            lessonId,
            answers: submittedAnswers,
          }),
        },
      );

      setResult(response.result);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'No fue posible evaluar tus respuestas. Inténtalo nuevamente.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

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

  const answeredCount = Object.keys(answers).length;
  const totalExercises = lesson.exercises.length;
  const allAnswered =
    totalExercises > 0 && answeredCount === totalExercises;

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

        {totalExercises > 0 ? (
          <>
            <div className="lesson__exercises-list">
              {lesson.exercises.map((exercise) => (
                <Exercise
                  key={exercise.order}
                  exercise={exercise}
                  selectedAnswer={answers[exercise.order]}
                  onAnswerChange={handleAnswerChange}
                  disabled={isSubmitting}
                />
              ))}
            </div>

            <p>
              Preguntas respondidas: {answeredCount} de {totalExercises}
            </p>

            <button
              className="lesson__submit-button"
              type="button"
              onClick={() => void handleSubmit()}
              disabled={!allAnswered || isSubmitting}
            >
              {isSubmitting ? 'Evaluando...' : 'Evaluar respuestas'}
            </button>

            {submitError && (
              <p role="alert" className="lesson__submit-error">
                {submitError}
              </p>
            )}

            {result && (
              <section
                className="lesson__result"
                aria-live="polite"
                aria-labelledby="lesson-result-title"
              >
                <h3 id="lesson-result-title">
                  Resultado de tu evaluación
                </h3>

                <p>
                  Obtuviste <strong>{result.score}%</strong> de calificación.
                </p>

                <p>
                  Respuestas correctas: {result.correctCount} de{' '}
                  {result.totalQuestions}.
                </p>

                <p>Tu progreso se guardó correctamente.</p>
              </section>
            )}
          </>
        ) : (
          <p>Esta lección todavía no tiene ejercicios disponibles.</p>
        )}
      </section>
    </main>
  );
}

export default Lesson;

