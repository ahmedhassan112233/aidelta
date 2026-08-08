import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAIErrorLog extends Document {
  userId?: mongoose.Types.ObjectId | string;
  feature: string;
  model: string;
  statusCode: number;
  errorMessage: string;
  rawError?: string;
  status: 'unresolved' | 'resolved';
  createdAt: Date;
  updatedAt: Date;
}

const AIErrorLogSchema = new Schema<IAIErrorLog>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    feature: { type: String, required: true },
    model: { type: String, default: 'gemini-1.5-flash' },
    statusCode: { type: Number, default: 500 },
    errorMessage: { type: String, required: true },
    rawError: { type: String },
    status: { type: String, enum: ['unresolved', 'resolved'], default: 'unresolved' }
  },
  { timestamps: true }
);

const AIErrorLog: Model<IAIErrorLog> =
  mongoose.models.AIErrorLog || mongoose.model<IAIErrorLog>('AIErrorLog', AIErrorLogSchema);

export default AIErrorLog;
