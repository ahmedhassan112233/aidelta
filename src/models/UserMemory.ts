import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IWeakTopic {
  subjectId?: string;
  subjectName: string;
  topic: string;
  errorCount: number;
  totalAttempted: number;
  accuracyRate: number; // 0 to 100
  lastAssessed: Date;
  reason?: string; // e.g. "أخطأت في 8 من 12 سؤالاً مرتبطة بـ Traversal"
}

export interface IMasteredTopic {
  subjectId?: string;
  subjectName: string;
  topic: string;
  accuracyRate: number;
  lastAssessed: Date;
}

export interface IQuizSummary {
  quizId?: string;
  quizTitle: string;
  subjectName?: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  date: Date;
}

export interface IStudyHabits {
  preferredStudyTime: string; // e.g. "مساءً", "صباحاً"
  averageSessionDurationMinutes: number;
  totalSessionsCompleted: number;
  totalQuizzesTaken: number;
  totalFlashcardsReviewed: number;
  lastActiveDate: Date;
}

export interface IUserMemory extends Document {
  userId: mongoose.Types.ObjectId | string;
  weakTopics: IWeakTopic[];
  masteredTopics: IMasteredTopic[];
  quizHistorySummary: IQuizSummary[];
  studyHabits: IStudyHabits;
  notesForAI: string[];
  createdAt: Date;
  updatedAt: Date;
}

const UserMemorySchema: Schema = new Schema<IUserMemory>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    weakTopics: [
      {
        subjectId: { type: String, default: '' },
        subjectName: { type: String, required: true },
        topic: { type: String, required: true },
        errorCount: { type: Number, default: 0 },
        totalAttempted: { type: Number, default: 0 },
        accuracyRate: { type: Number, default: 0 },
        lastAssessed: { type: Date, default: Date.now },
        reason: { type: String, default: '' },
      },
    ],
    masteredTopics: [
      {
        subjectId: { type: String, default: '' },
        subjectName: { type: String, required: true },
        topic: { type: String, required: true },
        accuracyRate: { type: Number, default: 100 },
        lastAssessed: { type: Date, default: Date.now },
      },
    ],
    quizHistorySummary: [
      {
        quizId: { type: String, default: '' },
        quizTitle: { type: String, required: true },
        subjectName: { type: String, default: '' },
        score: { type: Number, required: true },
        totalQuestions: { type: Number, required: true },
        percentage: { type: Number, required: true },
        date: { type: Date, default: Date.now },
      },
    ],
    studyHabits: {
      preferredStudyTime: { type: String, default: 'مساءً' },
      averageSessionDurationMinutes: { type: Number, default: 30 },
      totalSessionsCompleted: { type: Number, default: 0 },
      totalQuizzesTaken: { type: Number, default: 0 },
      totalFlashcardsReviewed: { type: Number, default: 0 },
      lastActiveDate: { type: Date, default: Date.now },
    },
    notesForAI: [{ type: String }],
  },
  {
    timestamps: true,
  }
);

// Prevent overwrite on hot-reload
const UserMemory: Model<IUserMemory> =
  mongoose.models.UserMemory || mongoose.model<IUserMemory>('UserMemory', UserMemorySchema);

export default UserMemory;
