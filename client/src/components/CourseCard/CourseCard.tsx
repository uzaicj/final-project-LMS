
import type { Course } from '../../types/course';
import { Link } from 'react-router-dom';
import './coursecard.css';

type CourseCardProps = {
  course: Course;
};

function CourseCard({ course }: CourseCardProps) {
  return (
    <article className="course-card">
      {course.imageUrl && (
        <img
          src={course.imageUrl}
          alt={`Portada del curso ${course.title}`}
          className="course-card__image"
        />
      )}

      <div className="course-card__content">
        <span className="course-card__level">{course.level}</span>

        <h3 className="course-card__title">{course.title}</h3>

        <p className="course-card__description">
          {course.description}
        </p>

        <Link
          className="course-card__button"
          to={`/courses/${course._id}`}
        >
          Ver curso
        </Link>
      </div>
    </article>
  );
}

export default CourseCard;
