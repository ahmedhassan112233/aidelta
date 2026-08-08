import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAIFeedback extends Document {
  messageId: string;
  userId?: mongoose.Types.ObjectId | string;
  rating: 'like' | 'dislike';
  feedbackText?: string;
  feature: string;
  prompt?: string;
  response?: string;
  createdAt: Date;
}

const AIFeedbackSchema: Schema = new Schema<IAIFeedback>(
  {
    messageId: { type: String, required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: false },
    rating: { type: String, enum: ['like', 'dislike'], required: true },
    feedbackText: { type: String, required: false },
    feature: { type: String, default: 'AI Chat', index: true },
    prompt: { type: String, required: false },
    response: { type: String, required: false },
    createdAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true }
);

export const AIFeedback: Model<IAIFeedback> =
  mongoose.models.AIFeedback || mongoose.model<IAIFeedback>('AIFeedback', AIFeedbackSchema);

export default AIFeedback;
