import mongoose, { Schema, Document } from 'mongoose';

export interface IGroup extends Document {
  name: string;
  description: string;
  image?: string;
  type: 'academic' | 'subject' | 'study_room' | 'club';
  universityId?: string;
  facultyId?: string;
  departmentId?: string;
  level?: number;
  subjectId?: string;
  ownerId: string;
  pinnedMessageId?: string;
  memberCount: number;
  isPrivate: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const GroupSchema = new Schema<IGroup>(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    image: { type: String, default: '' },
    type: {
      type: String,
      enum: ['academic', 'subject', 'study_room', 'club'],
      default: 'subject'
    },
    universityId: { type: String, index: true },
    facultyId: { type: String, index: true },
    departmentId: { type: String, index: true },
    level: { type: Number, index: true },
    subjectId: { type: String, index: true },
    ownerId: { type: String, required: true, index: true },
    pinnedMessageId: { type: String, default: null },
    memberCount: { type: Number, default: 1 },
    isPrivate: { type: Boolean, default: false }
  },
  { timestamps: true }
);

GroupSchema.index({ name: 'text', description: 'text' });

export default mongoose.models.Group || mongoose.model<IGroup>('Group', GroupSchema);
