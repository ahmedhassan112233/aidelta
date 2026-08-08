import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  role: 'student' | 'faculty' | 'admin';
  university?: mongoose.Types.ObjectId | string;
  faculty?: mongoose.Types.ObjectId | string;
  department?: string;
  level?: number;
  semester?: number;
  avatar?: string;
  bio?: string;
  XP: number;
  streak: number;
  rank: string;
  achievements: string[];
  followers: mongoose.Types.ObjectId[];
  following: mongoose.Types.ObjectId[];
  isVerified: boolean;
  verificationToken?: string;
  resetPasswordToken?: string;
  resetPasswordExpire?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ['student', 'faculty', 'admin'], default: 'student' },
    university: { type: Schema.Types.ObjectId, ref: 'University' },
    faculty: { type: Schema.Types.ObjectId, ref: 'Faculty' },
    department: { type: String, default: '' },
    level: { type: Number, default: 1 },
    semester: { type: Number, default: 1 },
    avatar: { type: String, default: '' },
    bio: { type: String, default: '' },
    XP: { type: Number, default: 0 },
    streak: { type: Number, default: 0 },
    rank: { type: String, default: 'مبتدئ' },
    achievements: [{ type: String }],
    followers: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    following: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    isVerified: { type: Boolean, default: false },
    verificationToken: { type: String },
    resetPasswordToken: { type: String },
    resetPasswordExpire: { type: Date },
  },
  { timestamps: true }
);

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
export default User;
