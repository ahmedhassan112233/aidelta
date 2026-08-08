import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IFileChunk extends Document {
  fileId: mongoose.Types.ObjectId | string;
  chunkIndex: number;
  pageNumber: number;
  lectureTitle: string;
  text: string;
  keywords: string[];
  fileHash?: string;
  createdAt: Date;
  updatedAt: Date;
}

const FileChunkSchema = new Schema<IFileChunk>(
  {
    fileId: { type: Schema.Types.ObjectId, ref: 'FileModel', required: true, index: true },
    chunkIndex: { type: Number, required: true },
    pageNumber: { type: Number, default: 1 },
    lectureTitle: { type: String, default: 'المحاضرة العامة' },
    text: { type: String, required: true },
    keywords: [{ type: String }],
    fileHash: { type: String, index: true }
  },
  { timestamps: true }
);

const FileChunk: Model<IFileChunk> = mongoose.models.FileChunk || mongoose.model<IFileChunk>('FileChunk', FileChunkSchema);
export default FileChunk;
