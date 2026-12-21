
import { describe, expect, it } from '@jest/globals';
import mongoose from 'mongoose';
import Lesson from '../../src/models/Lesson.js';

describe('Lesson model', () => {
  const validLesson = {
    course: new mongoose.Types.ObjectId(),
    title: 'Introducing Yourself',
    description: 'Learn how to introduce yourself in English.',
    content: [
      {
        type: 'text',
        content: 'Hello! My name is Anna.',
      },
    ],
    exercises: [
      {
        question: 'How do you introduce yourself?',
        options: ['My name is Anna.', 'Goodbye.', 'Thank you.'],
        correctAnswer: 0,
        order: 1,
      },
    ],
    order: 1,
  };

  it('accepts a valid lesson', async () => {
    const lesson = new Lesson(validLesson);

    await expect(lesson.validate()).resolves.toBeUndefined();
  });

  it('requires the main lesson fields', async () => {
    const lesson = new Lesson({});

    await expect(lesson.validate()).rejects.toMatchObject({
      errors: {
        course: expect.anything(),
        title: expect.anything(),
        description: expect.anything(),
        order: expect.anything(),
      },
    });
  });

  it('does not accept an invalid content section type', async () => {
    const lesson = new Lesson({
      ...validLesson,
      content: [{ type: 'video', content: 'Lesson content' }],
    });

    await expect(lesson.validate()).rejects.toMatchObject({
      errors: {
        'content.0.type': expect.anything(),
      },
    });
  });

  it('requires at least two exercise options', async () => {
    const lesson = new Lesson({
      ...validLesson,
      exercises: [
        {
          ...validLesson.exercises[0],
          options: ['Only one option'],
        },
      ],
    });

    await expect(lesson.validate()).rejects.toMatchObject({
      errors: {
        'exercises.0.options': expect.anything(),
      },
    });
  });

  it('does not accept a correct answer outside the options range', async () => {
    const lesson = new Lesson({
      ...validLesson,
      exercises: [
        {
          ...validLesson.exercises[0],
          correctAnswer: 3,
        },
      ],
    });

    await expect(lesson.validate()).rejects.toMatchObject({
      errors: {
        'exercises.0.correctAnswer': expect.anything(),
      },
    });
  });

  it('requires integer values for exercise and lesson order', async () => {
    const lesson = new Lesson({
      ...validLesson,
      order: 1.5,
      exercises: [
        {
          ...validLesson.exercises[0],
          order: 1.5,
        },
      ],
    });

    await expect(lesson.validate()).rejects.toMatchObject({
      errors: {
        order: expect.anything(),
        'exercises.0.order': expect.anything(),
      },
    });
  });
});
