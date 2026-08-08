import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IQuizQuestion {
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
  explanation?: string;
}

export interface IQuiz extends Document {
  title: string;
  subjectId: mongoose.Types.ObjectId | string;
  lectureId?: string;
  creatorId: mongoose.Types.ObjectId | string;
  questions: IQuizQuestion[];
  difficulty: 'easy' | 'medium' | 'hard';
  createdAt: Date;
  updatedAt: Date;
}

const QuizQuestionSchema = new Schema<IQuizQuestion>({
  questionText: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswerIndex: { type: Number, required: true },
  explanation: { type: String, default: '' },
});

const QuizSchema = new Schema<IQuiz>(
  {
    title: { type: String, required: true, trim: true },
    subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
    lectureId: { type: String, default: '' },
    creatorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    questions: [QuizQuestionSchema],
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
  },
  { timestamps: true }
);

const Quiz: Model<IQuiz> = mongoose.models.Quiz || mongoose.model<IQuiz>('Quiz', QuizSchema);
export default Quiz;
