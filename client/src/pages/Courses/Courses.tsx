
import { useState } from 'react';

import { courses } from '../../data/courses';
import CourseCard from '../../components/CourseCard/CourseCard';
import type { Course } from '../../types/course';

import './courses.css';

type CoursesFilter = Course['level'] | 'all';

function Courses() {
  const [selectedLevel, setSelectedLevel] = useState<CoursesFilter>('all');

  const filteredCourses =
    selectedLevel === 'all'
      ? courses
      : courses.filter((course) => course.level === selectedLevel);

  return (
    <main>
      <section className="courses" aria-labelledby="courses-title">
        <h1 id="courses-title" className="courses__title">
          Explora nuestros cursos
        </h1>

        <p className="courses__description">
          Descubre nuestros cursos de inglés, explora los diferentes niveles de
          aprendizaje y encuentra el curso que mejor se adapte a tus objetivos.
        </p>

        <div className="courses__filter">
          <label htmlFor="course-level" className="courses__filter-label">
            Filtrar por nivel
          </label>

          <select
            id="course-level"
            className="courses__filter-select"
            value={selectedLevel}
            onChange={(event) =>
              setSelectedLevel(event.target.value as CoursesFilter)
            }
          >
            <option value="all">Todos los niveles</option>
            <option value="A1">A1</option>
            <option value="A2">A2</option>
            <option value="B1">B1</option>
            <option value="B2">B2</option>
            <option value="C1">C1</option>
            <option value="C2">C2</option>
          </select>
        </div>

        {filteredCourses.length > 0 ? (
          <div className="courses__list">
            {filteredCourses.map((course) => (
              <CourseCard key={course._id} course={course} />
            ))}
          </div>
        ) : (
          <div className="courses__empty" role="status">
            <h2 className="courses__empty-title">
              No hay cursos disponibles
            </h2>

            <p className="courses__empty-description">
              No encontramos cursos para el nivel {selectedLevel}. Prueba
              seleccionando otro nivel.
            </p>

            <button
              className="courses__reset-button"
              type="button"
              onClick={() => setSelectedLevel('all')}
            >
              Ver todos los cursos
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default Courses;
