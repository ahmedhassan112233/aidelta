import mongoose, { Schema, Document } from 'mongoose';

export interface IDepartment extends Document {
  name: string;
  code: string;
  facultyId: mongoose.Types.ObjectId | string;
  isActive: boolean;
}

const DepartmentSchema = new Schema<IDepartment>({
  name: { type: String, required: true },
  code: { type: String, required: true },
  facultyId: { type: Schema.Types.ObjectId, ref: 'Faculty', required: true, index: true },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.models.Department || mongoose.model<IDepartment>('Department', DepartmentSchema);
