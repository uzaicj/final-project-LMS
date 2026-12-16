
import { describe, expect, it } from '@jest/globals';
import Course from '../../src/models/Course.js';

describe('Course model', () => {
  const validCourse = {
    title: 'English for Beginners',
    description: 'An introductory English course.',
    level: 'A1',
    objectives: ['Introduce yourself', 'Ask basic questions'],
    imageUrl: 'https://example.com/course.jpg',
    lessons: [],
  };

  it('accepts a valid course', async () => {
    const course = new Course(validCourse);

    await expect(course.validate()).resolves.toBeUndefined();
  });

  it('requires the main course fields', async () => {
    const course = new Course({});

    await expect(course.validate()).rejects.toMatchObject({
      errors: {
        title: expect.anything(),
        description: expect.anything(),
        level: expect.anything(),
        imageUrl: expect.anything(),
      },
    });
  });

  it('does not accept an invalid course level', async () => {
    const course = new Course({
      ...validCourse,
      level: 'C3',
    });

    await expect(course.validate()).rejects.toMatchObject({
      errors: {
        level: expect.anything(),
      },
    });
  });
});
