import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAnswerAttempt {
  questionIndex: number;
  selectedOptionIndex: number;
  isCorrect: boolean;
}

export interface IQuizAttempt extends Document {
  quizId: mongoose.Types.ObjectId | string;
  userId: mongoose.Types.ObjectId | string;
  score: number;
  totalQuestions: number;
  answers: IAnswerAttempt[];
  weakTopics: string[];
  timeSpentSeconds: number;
  createdAt: Date;
  updatedAt: Date;
}

const AnswerAttemptSchema = new Schema<IAnswerAttempt>({
  questionIndex: { type: Number, required: true },
  selectedOptionIndex: { type: Number, required: true },
  isCorrect: { type: Boolean, required: true },
});

const QuizAttemptSchema = new Schema<IQuizAttempt>(
  {
    quizId: { type: Schema.Types.ObjectId, ref: 'Quiz', required: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    score: { type: Number, required: true },
    totalQuestions: { type: Number, required: true },
    answers: [AnswerAttemptSchema],
    weakTopics: [{ type: String }],
    timeSpentSeconds: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const QuizAttempt: Model<IQuizAttempt> =
  mongoose.models.QuizAttempt || mongoose.model<IQuizAttempt>('QuizAttempt', QuizAttemptSchema);
export default QuizAttempt;
