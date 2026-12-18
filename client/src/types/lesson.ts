
export type LessonContentSection = {
  type: 'text' | 'vocabulary' | 'example';
  content: string;
};

export type LessonExercise = {
  question: string;
  options: string[];
  order: number;
};

export type LessonAnswer = {
  order: number;
  selectedAnswer: number;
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

export type ExerciseResult = {
  score: number;
  correctCount: number;
  totalQuestions: number;
};

export type SubmitAttemptResponse = {
  message: string;
  result: ExerciseResult;
  progress: {
    completedLessons: string[];
    exerciseAttempts: {
      lesson: string;
      score: number;
      attemptedAt: string;
    }[];
  };
};
