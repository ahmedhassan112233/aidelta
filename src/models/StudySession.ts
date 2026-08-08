import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IStudySession extends Document {
  userId: mongoose.Types.ObjectId | string;
  subjectId?: mongoose.Types.ObjectId | string;
  durationMinutes: number;
  date: Date;
  topic?: string;
  createdAt: Date;
  updatedAt: Date;
}

const StudySessionSchema = new Schema<IStudySession>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    subjectId: { type: Schema.Types.ObjectId, ref: 'Subject' },
    durationMinutes: { type: Number, required: true },
    date: { type: Date, default: Date.now },
    topic: { type: String, default: '' },
  },
  { timestamps: true }
);

const StudySession: Model<IStudySession> =
  mongoose.models.StudySession || mongoose.model<IStudySession>('StudySession', StudySessionSchema);
export default StudySession;
