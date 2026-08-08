import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IFaculty extends Document {
  name: string;
  universityId: mongoose.Types.ObjectId | string;
  departments: string[];
  levels: number;
  semesters: number;
  createdAt: Date;
  updatedAt: Date;
}

const FacultySchema = new Schema<IFaculty>(
  {
    name: { type: String, required: true, trim: true },
    universityId: { type: Schema.Types.ObjectId, ref: 'University', required: true },
    departments: [{ type: String }],
    levels: { type: Number, default: 4 },
    semesters: { type: Number, default: 2 },
  },
  { timestamps: true }
);

const Faculty: Model<IFaculty> = mongoose.models.Faculty || mongoose.model<IFaculty>('Faculty', FacultySchema);
export default Faculty;
