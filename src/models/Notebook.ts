import mongoose, { Schema, Document, Model } from 'mongoose';

export interface INotebook extends Document {
  userId: mongoose.Types.ObjectId | string;
  subjectId?: mongoose.Types.ObjectId | string;
  title: string;
  notes: mongoose.Types.ObjectId[];
  fileIds: mongoose.Types.ObjectId[];
  aiSummary?: string;
  createdAt: Date;
  updatedAt: Date;
}

const NotebookSchema = new Schema<INotebook>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    subjectId: { type: Schema.Types.ObjectId, ref: 'Subject' },
    title: { type: String, required: true, trim: true },
    notes: [{ type: Schema.Types.ObjectId, ref: 'Note' }],
    fileIds: [{ type: Schema.Types.ObjectId, ref: 'FileModel' }],
    aiSummary: { type: String, default: '' },
  },
  { timestamps: true }
);

const Notebook: Model<INotebook> = mongoose.models.Notebook || mongoose.model<INotebook>('Notebook', NotebookSchema);
export default Notebook;
