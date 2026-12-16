
import mongoose from 'mongoose';

const exerciseAttemptSchema = new mongoose.Schema(
  {
    lesson: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lesson',
      required: true,
    },
    score: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    attemptedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false },
);

const progressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    completedLessons: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Lesson',
      },
    ],
    exerciseAttempts: {
      type: [exerciseAttemptSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

const Progress = mongoose.model('Progress', progressSchema);

export default Progress;
