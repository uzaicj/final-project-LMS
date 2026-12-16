
import { describe, expect, it } from '@jest/globals';
import mongoose from 'mongoose';
import Progress from '../../src/models/Progress.js';

describe('Progress model', () => {
  const validProgress = {
    user: new mongoose.Types.ObjectId(),
    completedLessons: [],
    exerciseAttempts: [
      {
        lesson: new mongoose.Types.ObjectId(),
        score: 80,
      },
    ],
  };

  it('accepts valid student progress', async () => {
    const progress = new Progress(validProgress);

    await expect(progress.validate()).resolves.toBeUndefined();
  });

  it('requires a user reference', async () => {
    const progress = new Progress({
      completedLessons: [],
      exerciseAttempts: [],
    });

    await expect(progress.validate()).rejects.toMatchObject({
      errors: {
        user: expect.anything(),
      },
    });
  });

  it('does not accept scores below 0 or above 100', async () => {
    const lowScore = new Progress({
      ...validProgress,
      exerciseAttempts: [
        { lesson: new mongoose.Types.ObjectId(), score: -1 },
      ],
    });

    const highScore = new Progress({
      ...validProgress,
      exerciseAttempts: [
        { lesson: new mongoose.Types.ObjectId(), score: 101 },
      ],
    });

    await expect(lowScore.validate()).rejects.toMatchObject({
      errors: {
        'exerciseAttempts.0.score': expect.anything(),
      },
    });

    await expect(highScore.validate()).rejects.toMatchObject({
      errors: {
        'exerciseAttempts.0.score': expect.anything(),
      },
    });
  });
});
