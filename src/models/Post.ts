import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IPost extends Document {
  authorId: mongoose.Types.ObjectId | string;
  universityId?: mongoose.Types.ObjectId | string;
  facultyId?: mongoose.Types.ObjectId | string;
  level?: number;
  content: string;
  images: string[];
  files: string[];
  likes: mongoose.Types.ObjectId[];
  commentsCount: number;
  type: 'general' | 'announcement' | 'question' | 'summary';
  createdAt: Date;
  updatedAt: Date;
}

const PostSchema = new Schema<IPost>(
  {
    authorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    universityId: { type: Schema.Types.ObjectId, ref: 'University' },
    facultyId: { type: Schema.Types.ObjectId, ref: 'Faculty' },
    level: { type: Number },
    content: { type: String, required: true },
    images: [{ type: String }],
    files: [{ type: String }],
    likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    commentsCount: { type: Number, default: 0 },
    type: { type: String, enum: ['general', 'announcement', 'question', 'summary'], default: 'general' },
  },
  { timestamps: true }
);

const Post: Model<IPost> = mongoose.models.Post || mongoose.model<IPost>('Post', PostSchema);
export default Post;
