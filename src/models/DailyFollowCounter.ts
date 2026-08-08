import mongoose, { Schema, Document } from 'mongoose';

export interface IDailyFollowCounter extends Document {
  userId: mongoose.Types.ObjectId;
  date: string; // YYYY-MM-DD
  count: number;
}

const DailyFollowCounterSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: String, required: true },
  count: { type: Number, default: 0 },
});

DailyFollowCounterSchema.index({ userId: 1, date: 1 }, { unique: true });

export default mongoose.models.DailyFollowCounter || mongoose.model<IDailyFollowCounter>('DailyFollowCounter', DailyFollowCounterSchema);
