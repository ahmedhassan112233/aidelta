import mongoose, { Schema, Document } from 'mongoose';

export interface ILevel extends Document {
  name: string;
  number: number;
  facultyId?: mongoose.Types.ObjectId | string;
  isActive: boolean;
}

const LevelSchema = new Schema<ILevel>({
  name: { type: String, required: true },
  number: { type: Number, required: true },
  facultyId: { type: Schema.Types.ObjectId, ref: 'Faculty' },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.models.Level || mongoose.model<ILevel>('Level', LevelSchema);
