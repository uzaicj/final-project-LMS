
import { z } from 'zod';

const submitAttemptSchema = z.object({
  lessonId: z.string().regex(/^[a-f\d]{24}$/i),
  answers: z
    .array(
      z.object({
        order: z.number().int().positive(),
        selectedAnswer: z.number().int().nonnegative(),
      }),
    )
    .min(1),
});

export default submitAttemptSchema;
