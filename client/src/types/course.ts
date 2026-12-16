
export type CourseLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type Course = {
  _id: string;
  title: string;
  description: string;
  level: CourseLevel;
  objectives: string[];
  imageUrl: string;
  lessons: string[];
};

export type LessonSummary = {
  _id: string;
  title: string;
  description: string;
  order: number;
};

export type CourseDetailsData = Omit<Course, 'lessons'> & {
  lessons: LessonSummary[];
};
