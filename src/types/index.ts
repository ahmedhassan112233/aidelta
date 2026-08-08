export type UserRole = 'student' | 'faculty' | 'admin';

export interface IUserDTO {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  university?: string;
  faculty?: string;
  department?: string;
  level?: number;
  semester?: number;
  avatar?: string;
  bio?: string;
  XP: number;
  streak: number;
  rank: string;
  achievements: string[];
  isVerified: boolean;
  createdAt: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}
