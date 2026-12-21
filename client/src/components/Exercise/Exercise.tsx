
import type { LessonExercise } from '../../types/lesson';

import './exercise.css';

type ExerciseProps = {
  exercise: LessonExercise;
  selectedAnswer: number | undefined;
  onAnswerChange: (order: number, selectedAnswer: number) => void;
  disabled?: boolean;
};

function Exercise({
  exercise,
  selectedAnswer,
  onAnswerChange,
  disabled = false,
}: ExerciseProps) {
  return (
    <article className="exercise">
      <h3 className="exercise__question">
        {exercise.order}. {exercise.question}
      </h3>

      <fieldset className="exercise__options" disabled={disabled}>
        <legend className="exercise__legend">
          Selecciona una respuesta
        </legend>

        {exercise.options.map((option, index) => {
          const optionId = `exercise-${exercise.order}-${index}`;

          return (
            <label
              className="exercise__option"
              htmlFor={optionId}
              key={optionId}
            >
              <input
                id={optionId}
                type="radio"
                name={`exercise-${exercise.order}`}
                value={index}
                checked={selectedAnswer === index}
                onChange={() => onAnswerChange(exercise.order, index)}
              />

              <span>{option}</span>
            </label>
          );
        })}
      </fieldset>
    </article>
  );
}

export default Exercise;


