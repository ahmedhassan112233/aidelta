import dbConnect from '@/lib/db';
import mongoose from 'mongoose';

// Notification Mongoose Schema & Model
const NotificationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    actorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    type: { 
      type: String, 
      enum: [
        'follow', 'mention', 'like', 'comment', 'reply',
        'message', 'group_message',
        'quiz_result', 'new_material', 'study_reminder',
        'answer', 'accepted_answer', 'new_file',
        'security_alert', 'announcement'
      ],
      required: true,
      index: true
    },
    category: {
      type: String,
      enum: ['social', 'chat', 'study', 'community', 'system'],
      default: 'system',
      index: true
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    targetType: { 
      type: String, 
      enum: ['post', 'question', 'quiz', 'file', 'chat', 'profile', 'subject', 'group', 'announcement', 'none'],
      default: 'none'
    },
    targetId: { type: String },
    isRead: { type: Boolean, default: false, index: true },
    metadata: { type: mongoose.Schema.Types.Mixed },
    createdAt: { type: Date, default: Date.now, index: true }
  },
  { timestamps: true }
);

export const Notification = mongoose.models.Notification || mongoose.model('Notification', NotificationSchema);

// Category Mapper Helper
export function getCategoryForType(type: string): string {
  if (['follow', 'mention', 'like', 'comment', 'reply'].includes(type)) return 'social';
  if (['message', 'group_message'].includes(type)) return 'chat';
  if (['quiz_result', 'new_material', 'study_reminder'].includes(type)) return 'study';
  if (['answer', 'accepted_answer', 'new_file'].includes(type)) return 'community';
  return 'system';
}

// Deep Link Generator Helper
export function getNotificationDeepLink(targetType?: string, targetId?: string): string {
  if (!targetType || targetType === 'none' || !targetId) return '/notifications';
  switch (targetType) {
    case 'post': return `/community#post-${targetId}`;
    case 'question': return `/questions/${targetId}`;
    case 'quiz': return `/quizzes/${targetId}`;
    case 'file': return `/files/${targetId}`;
    case 'chat': return `/chat?id=${targetId}`;
    case 'group': return `/chat?group=${targetId}`;
    case 'profile': return `/profile/${targetId}`;
    case 'subject': return `/subjects/${targetId}`;
    default: return '/notifications';
  }
}

// 1. Create Single Notification
export async function createNotification(params: {
  userId: string;
  actorId?: string;
  type: string;
  title: string;
  message: string;
  targetType?: string;
  targetId?: string;
  metadata?: any;
}) {
  await dbConnect();
  const category = getCategoryForType(params.type);
  const notification = await Notification.create({
    userId: params.userId,
    actorId: params.actorId,
    type: params.type,
    category,
    title: params.title,
    message: params.message,
    targetType: params.targetType || 'none',
    targetId: params.targetId,
    metadata: params.metadata
  });
  return notification;
}

// 2. Bulk Notification Creator (e.g. for Broadcasts)
export async function createBulkNotification(
  userIds: string[],
  params: {
    type: string;
    title: string;
    message: string;
    targetType?: string;
    targetId?: string;
    metadata?: any;
  }
) {
  await dbConnect();
  if (!userIds || userIds.length === 0) return 0;
  
  const category = getCategoryForType(params.type);
  const docs = userIds.map((uId) => ({
    userId: uId,
    type: params.type,
    category,
    title: params.title,
    message: params.message,
    targetType: params.targetType || 'none',
    targetId: params.targetId,
    metadata: params.metadata,
    isRead: false,
    createdAt: new Date()
  }));

  const result = await Notification.insertMany(docs);
  return result.length;
}

// 3. Mark Single Notification as Read
export async function markAsRead(notificationId: string, userId: string) {
  await dbConnect();
  const updated = await Notification.findOneAndUpdate(
    { _id: notificationId, userId },
    { isRead: true },
    { new: true }
  );
  return updated;
}

// 4. Mark All User Notifications as Read
export async function markAllAsRead(userId: string) {
  await dbConnect();
  const result = await Notification.updateMany(
    { userId, isRead: false },
    { isRead: true }
  );
  return result.modifiedCount;
}

// 5. Get Unread Count for Header Badges
export async function getUnreadCount(userId: string) {
  await dbConnect();
  const count = await Notification.countDocuments({ userId, isRead: false });
  return count;
}
