
import type { Course } from '../types/course';

export const courses: Course[] = [
  {
    _id: 'course-001',
    title: 'English Foundations',
    description:
      'Desarrolla las bases del inglés y aprende a comunicarte en situaciones cotidianas mediante vocabulario, gramática y expresiones esenciales.',
    level: 'A1',
    objectives: [
      'Presentarte y compartir información personal.',
      'Utilizar expresiones básicas en situaciones cotidianas.',
      'Comprender y construir oraciones sencillas.',
    ],
    imageUrl: 'https://inhispania.com/storage/2026/04/course-a1.png',
    lessons: ['lesson-001', 'lesson-002', 'lesson-003'],
  },
  {
    _id: 'course-002',
    title: 'Everyday English',
    description:
      'Mejora tu comunicación en inglés mediante conversaciones, situaciones prácticas y vocabulario para desenvolverte con mayor confianza.',
    level: 'A2',
    objectives: [
      'Describir experiencias y actividades cotidianas.',
      'Participar en conversaciones sobre temas familiares.',
      'Comprender textos y mensajes sencillos.',
    ],
    imageUrl: 'https://inhispania.com/storage/2026/04/course-a1.png',
    lessons: ['lesson-004', 'lesson-005', 'lesson-006'],
  },
  {
    _id: 'course-003',
    title: 'English for Professional Communication',
    description:
      'Fortalece tus habilidades de comunicación en contextos académicos y profesionales mediante vocabulario específico y situaciones reales.',
    level: 'B1',
    objectives: [
      'Expresar opiniones y argumentar sobre diferentes temas.',
      'Participar en conversaciones de contextos profesionales.',
      'Comprender textos relacionados con el ámbito laboral.',
    ],
    imageUrl: 'https://inhispania.com/storage/2026/04/course-a1.png',
    lessons: ['lesson-007', 'lesson-008', 'lesson-009'],
  },
];
