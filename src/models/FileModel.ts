import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IFileModel extends Document {
  title: string;
  description?: string;
  subjectId: mongoose.Types.ObjectId | string;
  lectureId?: string;
  uploaderId: mongoose.Types.ObjectId | string;
  fileUrl: string;
  fileType: string;
  fileSize: number;
  mimeType: string;
  tags: string[];
  isPrivate: boolean;
  aiIndexed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const FileModelSchema = new Schema<IFileModel>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
    lectureId: { type: String, default: '' },
    uploaderId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    fileUrl: { type: String, required: true },
    fileType: { type: String, required: true },
    fileSize: { type: Number, default: 0 },
    mimeType: { type: String, default: '' },
    tags: [{ type: String }],
    isPrivate: { type: Boolean, default: false },
    aiIndexed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const FileModel: Model<IFileModel> = mongoose.models.FileModel || mongoose.model<IFileModel>('FileModel', FileModelSchema);
export default FileModel;
