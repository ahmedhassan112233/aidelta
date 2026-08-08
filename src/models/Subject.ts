import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ISubject extends Document {
  name: string;
  code: string;
  facultyId: mongoose.Types.ObjectId | string;
  departmentId?: string;
  level: number;
  semester: number;
  description?: string;
  icon?: string;
  createdAt: Date;
  updatedAt: Date;
}

const SubjectSchema = new Schema<ISubject>(
  {
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, trim: true },
    facultyId: { type: Schema.Types.ObjectId, ref: 'Faculty', required: true },
    departmentId: { type: String, default: '' },
    level: { type: Number, required: true },
    semester: { type: Number, required: true },
    description: { type: String, default: '' },
    icon: { type: String, default: 'book' },
  },
  { timestamps: true }
);

const Subject: Model<ISubject> = mongoose.models.Subject || mongoose.model<ISubject>('Subject', SubjectSchema);
export default Subject;
