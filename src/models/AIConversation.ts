import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAIMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
}

export interface IAIConversation extends Document {
  userId: mongoose.Types.ObjectId | string;
  title: string;
  mode: 'chat' | 'summarize' | 'quiz' | 'explain' | 'flashcards';
  fileIds: mongoose.Types.ObjectId[];
  messages: IAIMessage[];
  createdAt: Date;
  updatedAt: Date;
}

const AIMessageSchema = new Schema<IAIMessage>({
  role: { type: String, enum: ['user', 'assistant', 'system'], required: true },
  content: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
});

const AIConversationSchema = new Schema<IAIConversation>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, default: 'محادثة جديدة' },
    mode: {
      type: String,
      enum: ['chat', 'summarize', 'quiz', 'explain', 'flashcards'],
      default: 'chat',
    },
    fileIds: [{ type: Schema.Types.ObjectId, ref: 'FileModel' }],
    messages: [AIMessageSchema],
  },
  { timestamps: true }
);

const AIConversation: Model<IAIConversation> =
  mongoose.models.AIConversation || mongoose.model<IAIConversation>('AIConversation', AIConversationSchema);
export default AIConversation;
