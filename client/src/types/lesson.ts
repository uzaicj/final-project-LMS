
export type LessonContentSection = {
  type: 'text' | 'vocabulary' | 'example';
  content: string;
};

export type LessonExercise = {
  question: string;
  options: string[];
  order: number;
};

export type LessonData = {
  _id: string;
  course: string;
  title: string;
  description: string;
  content: LessonContentSection[];
  exercises: LessonExercise[];
  order: number;
};
