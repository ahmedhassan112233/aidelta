import mongoose, { Schema } from 'mongoose';

// 1. User
const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  avatar: { type: String, default: '' },
  universityId: { type: Schema.Types.ObjectId, ref: 'University' },
  facultyId: { type: Schema.Types.ObjectId, ref: 'Faculty' },
  levelId: { type: Schema.Types.ObjectId, ref: 'Level' },
  status: { type: String, enum: ['active', 'disabled', 'banned'], default: 'active' },
  totalXP: { type: Number, default: 0 },
  streakDays: { type: Number, default: 0 },
  lastActiveAt: { type: Date, default: Date.now }
}, { timestamps: true });

// 2. Admin
const AdminSchema = new Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  roleId: { type: Schema.Types.ObjectId, ref: 'Role' },
  isSuperAdmin: { type: Boolean, default: false },
  status: { type: String, enum: ['active', 'disabled'], default: 'active' },
  lastLoginAt: { type: Date },
  lastIp: { type: String },
  userAgent: { type: String }
}, { timestamps: true });

// 3. Role
const RoleSchema = new Schema({
  name: { type: String, required: true, unique: true },
  displayName: { type: String, required: true },
  description: { type: String },
  permissions: [{ type: String }]
}, { timestamps: true });

// 4. University
const UniversitySchema = new Schema({
  name: { type: String, required: true, unique: true },
  logo: { type: String },
  description: { type: String },
  website: { type: String },
  location: { type: String },
  status: { type: String, enum: ['active', 'disabled'], default: 'active' }
}, { timestamps: true });

// 5. Faculty
const FacultySchema = new Schema({
  name: { type: String, required: true },
  universityId: { type: Schema.Types.ObjectId, ref: 'University', required: true },
  description: { type: String },
  status: { type: String, enum: ['active', 'disabled'], default: 'active' }
}, { timestamps: true });

// 6. Level
const LevelSchema = new Schema({
  name: { type: String, required: true },
  levelNumber: { type: Number, required: true },
  facultyId: { type: Schema.Types.ObjectId, ref: 'Faculty' },
  status: { type: String, enum: ['active', 'disabled'], default: 'active' }
}, { timestamps: true });

// 7. Subject
const SubjectSchema = new Schema({
  name: { type: String, required: true },
  code: { type: String, required: true },
  description: { type: String },
  professor: { type: String },
  facultyId: { type: Schema.Types.ObjectId, ref: 'Faculty', required: true },
  levelId: { type: Schema.Types.ObjectId, ref: 'Level', required: true },
  semester: { type: String, default: 'Term 1' },
  coverImage: { type: String },
  status: { type: String, enum: ['active', 'disabled'], default: 'active' }
}, { timestamps: true });

// 8. Lecture
const LectureSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String },
  videoUrl: { type: String },
  subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
  order: { type: Number, default: 1 }
}, { timestamps: true });

// 9. File
const FileSchema = new Schema({
  title: { type: String, required: true },
  fileUrl: { type: String, required: true },
  fileType: { type: String, enum: ['PDF', 'PPT', 'DOCX', 'Image', 'Video', 'Other'], required: true },
  fileSize: { type: Number, required: true }, // in bytes
  ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
  downloadsCount: { type: Number, default: 0 },
  viewsCount: { type: Number, default: 0 },
  isBlocked: { type: Boolean, default: false }
}, { timestamps: true });

// 10. Post
const PostSchema = new Schema({
  content: { type: String, required: true },
  authorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  universityId: { type: Schema.Types.ObjectId, ref: 'University' },
  facultyId: { type: Schema.Types.ObjectId, ref: 'Faculty' },
  levelId: { type: Schema.Types.ObjectId, ref: 'Level' },
  subjectId: { type: Schema.Types.ObjectId, ref: 'Subject' },
  likesCount: { type: Number, default: 0 },
  commentsCount: { type: Number, default: 0 },
  isPinned: { type: Boolean, default: false },
  status: { type: String, enum: ['approved', 'hidden', 'deleted'], default: 'approved' }
}, { timestamps: true });

// 11. Comment
const CommentSchema = new Schema({
  postId: { type: Schema.Types.ObjectId, ref: 'Post', required: true },
  authorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true },
  likesCount: { type: Number, default: 0 },
  status: { type: String, enum: ['approved', 'hidden', 'deleted'], default: 'approved' }
}, { timestamps: true });

// 12. Question
const QuestionSchema = new Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  authorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
  isSolved: { type: Boolean, default: false },
  acceptedAnswerId: { type: Schema.Types.ObjectId, ref: 'Answer' },
  status: { type: String, enum: ['approved', 'hidden', 'deleted'], default: 'approved' }
}, { timestamps: true });

// 13. Answer
const AnswerSchema = new Schema({
  questionId: { type: Schema.Types.ObjectId, ref: 'Question', required: true },
  authorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true },
  isAccepted: { type: Boolean, default: false },
  likesCount: { type: Number, default: 0 },
  status: { type: String, enum: ['approved', 'hidden', 'deleted'], default: 'approved' }
}, { timestamps: true });

// 14. Message
const MessageSchema = new Schema({
  conversationId: { type: Schema.Types.ObjectId, ref: 'Conversation', required: true },
  senderId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true },
  status: { type: String, enum: ['sent', 'read'], default: 'sent' }
}, { timestamps: true });

// 15. Conversation
const ConversationSchema = new Schema({
  type: { type: String, enum: ['direct', 'group', 'study_room'], default: 'direct' },
  title: { type: String },
  participants: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  lastMessageAt: { type: Date, default: Date.now }
}, { timestamps: true });

// 16. Notification
const NotificationSchema = new Schema({
  targetType: { type: String, enum: ['global', 'university', 'faculty', 'level', 'subject', 'user'], default: 'global' },
  targetId: { type: Schema.Types.ObjectId },
  title: { type: String, required: true },
  message: { type: String, required: true },
  image: { type: String },
  link: { type: String },
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  isScheduled: { type: Boolean, default: false },
  scheduledAt: { type: Date },
  isSent: { type: Boolean, default: true }
}, { timestamps: true });

// 17. Quiz
const QuizSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String },
  subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
  levelId: { type: Schema.Types.ObjectId, ref: 'Level' },
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Medium' },
  timeLimitMinutes: { type: Number, default: 15 },
  maxAttempts: { type: Number, default: 3 },
  isPublished: { type: Boolean, default: true },
  questionsCount: { type: Number, default: 0 }
}, { timestamps: true });

// 18. QuizQuestion
const QuizQuestionSchema = new Schema({
  quizId: { type: Schema.Types.ObjectId, ref: 'Quiz', required: true },
  questionText: { type: String, required: true },
  type: { type: String, enum: ['MCQ', 'TrueFalse', 'ShortAnswer'], default: 'MCQ' },
  options: [{ type: String }],
  correctAnswer: { type: String, required: true },
  explanation: { type: String }
}, { timestamps: true });

// 19. QuizAttempt
const QuizAttemptSchema = new Schema({
  quizId: { type: Schema.Types.ObjectId, ref: 'Quiz', required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  score: { type: Number, required: true },
  totalQuestions: { type: Number, required: true },
  answers: [{ type: Schema.Types.Mixed }],
  timeSpentSeconds: { type: Number, default: 0 },
  passed: { type: Boolean, default: false }
}, { timestamps: true });

// 20. AIUsage
const AIUsageSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  feature: { type: String, required: true },
  tokensUsed: { type: Number, required: true },
  costEstimate: { type: Number, default: 0 },
  status: { type: String, enum: ['success', 'failed'], default: 'success' }
}, { timestamps: true });

// 21. AIPrompt
const AIPromptSchema = new Schema({
  key: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  systemPrompt: { type: String, required: true },
  version: { type: Number, default: 1 },
  history: [{
    version: { type: Number },
    systemPrompt: { type: String },
    updatedAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

// 22. Report
const ReportSchema = new Schema({
  reporterId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  targetType: { type: String, enum: ['post', 'comment', 'user', 'file', 'answer'], required: true },
  targetId: { type: Schema.Types.ObjectId, required: true },
  reason: { type: String, required: true },
  status: { type: String, enum: ['pending', 'reviewed', 'resolved', 'dismissed'], default: 'pending' },
  adminNote: { type: String }
}, { timestamps: true });

// 23. Announcement
const AnnouncementSchema = new Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  isPinned: { type: Boolean, default: false },
  isScheduled: { type: Boolean, default: false },
  scheduledAt: { type: Date },
  isPublished: { type: Boolean, default: true }
}, { timestamps: true });

// 24. Setting
const SettingSchema = new Schema({
  key: { type: String, required: true, unique: true },
  value: { type: Schema.Types.Mixed, required: true }
}, { timestamps: true });

// 25. AuditLog
const AuditLogSchema = new Schema({
  adminId: { type: Schema.Types.ObjectId, ref: 'Admin', required: true },
  adminUsername: { type: String, required: true },
  action: { type: String, required: true },
  target: { type: String, required: true },
  details: { type: Schema.Types.Mixed },
  ip: { type: String },
  userAgent: { type: String },
  result: { type: String, enum: ['success', 'failed'], default: 'success' }
}, { timestamps: true });

// 26. StudySession
const StudySessionSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  subjectId: { type: Schema.Types.ObjectId, ref: 'Subject' },
  durationMinutes: { type: Number, required: true },
  date: { type: Date, default: Date.now },
  topic: { type: String, default: '' }
}, { timestamps: true });

// 27. AIErrorLog
const AIErrorLogSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
  feature: { type: String, required: true },
  model: { type: String, default: 'gemini-1.5-flash' },
  statusCode: { type: Number, default: 500 },
  errorMessage: { type: String, required: true },
  rawError: { type: String },
  status: { type: String, enum: ['unresolved', 'resolved'], default: 'unresolved' }
}, { timestamps: true });

export const User = mongoose.models.User || mongoose.model('User', UserSchema);
export const Admin = mongoose.models.Admin || mongoose.model('Admin', AdminSchema);
export const Role = mongoose.models.Role || mongoose.model('Role', RoleSchema);
export const University = mongoose.models.University || mongoose.model('University', UniversitySchema);
export const Faculty = mongoose.models.Faculty || mongoose.model('Faculty', FacultySchema);
export const Level = mongoose.models.Level || mongoose.model('Level', LevelSchema);
export const Subject = mongoose.models.Subject || mongoose.model('Subject', SubjectSchema);
export const Lecture = mongoose.models.Lecture || mongoose.model('Lecture', LectureSchema);
export const FileModel = mongoose.models.File || mongoose.model('File', FileSchema);
export const Post = mongoose.models.Post || mongoose.model('Post', PostSchema);
export const Comment = mongoose.models.Comment || mongoose.model('Comment', CommentSchema);
export const Question = mongoose.models.Question || mongoose.model('Question', QuestionSchema);
export const Answer = mongoose.models.Answer || mongoose.model('Answer', AnswerSchema);
export const Message = mongoose.models.Message || mongoose.model('Message', MessageSchema);
export const Conversation = mongoose.models.Conversation || mongoose.model('Conversation', ConversationSchema);
export const Notification = mongoose.models.Notification || mongoose.model('Notification', NotificationSchema);
export const Quiz = mongoose.models.Quiz || mongoose.model('Quiz', QuizSchema);
export const QuizQuestion = mongoose.models.QuizQuestion || mongoose.model('QuizQuestion', QuizQuestionSchema);
export const QuizAttempt = mongoose.models.QuizAttempt || mongoose.model('QuizAttempt', QuizAttemptSchema);
export const AIUsage = mongoose.models.AIUsage || mongoose.model('AIUsage', AIUsageSchema);
export const AIPrompt = mongoose.models.AIPrompt || mongoose.model('AIPrompt', AIPromptSchema);
export const Report = mongoose.models.Report || mongoose.model('Report', ReportSchema);
export const Announcement = mongoose.models.Announcement || mongoose.model('Announcement', AnnouncementSchema);
export const Setting = mongoose.models.Setting || mongoose.model('Setting', SettingSchema);
export const AuditLog = mongoose.models.AuditLog || mongoose.model('AuditLog', AuditLogSchema);
export const StudySession = mongoose.models.StudySession || mongoose.model('StudySession', StudySessionSchema);
export const AIErrorLog = mongoose.models.AIErrorLog || mongoose.model('AIErrorLog', AIErrorLogSchema);

// 28. FileChunk
const FileChunkSchema = new Schema({
  fileId: { type: Schema.Types.ObjectId, ref: 'FileModel', required: true, index: true },
  chunkIndex: { type: Number, required: true },
  pageNumber: { type: Number, default: 1 },
  lectureTitle: { type: String, default: 'المحاضرة العامة' },
  text: { type: String, required: true },
  keywords: [{ type: String }],
  fileHash: { type: String, index: true }
}, { timestamps: true });

export const FileChunk = mongoose.models.FileChunk || mongoose.model('FileChunk', FileChunkSchema);
