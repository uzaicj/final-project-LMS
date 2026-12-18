
import mongoose from 'mongoose';

const contentSectionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
      enum: ['text', 'vocabulary', 'example'],
    },
    content: {
      type: String,
      required: true,
    },
  },
  { _id: false },
);

const exerciseSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
    },
    options: {
      type: [String],
      required: true,
      validate: {
        validator: (options: string[]) => options.length >= 2,
        message: 'Un ejercicio debe tener al menos dos opciones.',
      },
    },
    correctAnswer: {
      type: Number,
      required: true,
      min: 0,
      validate: {
        validator: function (this: { options: string[] }, value: number) {
          return Number.isInteger(value) && value < this.options.length;
        },
        message: 'La respuesta correcta debe ser un índice válido de las opciones.',
      },
    },
    order: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: 'El orden del ejercicio debe ser un número entero.',
      },
    },
  },
  { _id: false },
);

const lessonSchema = new mongoose.Schema(
  {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: [contentSectionSchema],
      required: true,
    },
    exercises: {
      type: [exerciseSchema],
      required: true,
    },
    order: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: 'El orden de la lección debe ser un número entero.',
      },
    },
  },
  {
    timestamps: true,
  },
);

const Lesson = mongoose.model('Lesson', lessonSchema);

export default Lesson;
