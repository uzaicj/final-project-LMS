
export interface ExerciseAttempt {
  lesson: string;
  score: number;
  attemptedAt: string;
}

export interface StudentProgress {
  _id: string;
  user: string;
  completedLessons: string[];
  exerciseAttempts: ExerciseAttempt[];
  createdAt: string;
  updatedAt: string;
}

export interface ProgressResponse {
  progress: StudentProgress;
}
