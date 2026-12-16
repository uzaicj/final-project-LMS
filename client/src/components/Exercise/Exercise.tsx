
import { useState } from 'react';

import type { LessonExercise } from '../../types/lesson';

import './exercise.css';

type ExerciseProps = {
  exercise: LessonExercise;
};

function Exercise({ exercise }: ExerciseProps) {
  const [selectedOption, setSelectedOption] = useState('');

  return (
    <article className="exercise">
      <h3 className="exercise__question">
        {exercise.order}. {exercise.question}
      </h3>

      <fieldset className="exercise__options">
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
                value={option}
                checked={selectedOption === option}
                onChange={() => setSelectedOption(option)}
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
