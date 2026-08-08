import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IQuestion extends Document {
  authorId: mongoose.Types.ObjectId | string;
  subjectId: mongoose.Types.ObjectId | string;
  title: string;
  content: string;
  tags: string[];
  acceptedAnswerId?: mongoose.Types.ObjectId | string;
  upvotes: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const QuestionSchema = new Schema<IQuestion>(
  {
    authorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    tags: [{ type: String }],
    acceptedAnswerId: { type: Schema.Types.ObjectId, ref: 'Answer' },
    upvotes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true }
);

const Question: Model<IQuestion> = mongoose.models.Question || mongoose.model<IQuestion>('Question', QuestionSchema);
export default Question;
