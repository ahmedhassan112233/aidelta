import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import University from '@/models/University';
import Faculty from '@/models/Faculty';
import Subject from '@/models/Subject';
import { getCurrentUser } from '@/lib/auth';

// Simple in-memory rate limiting map for search endpoint
const searchRateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string, maxRequests = 60, windowMs = 60000): boolean {
  const now = Date.now();
  const userLimit = searchRateLimitMap.get(ip);
  if (!userLimit || now > userLimit.resetAt) {
    searchRateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (userLimit.count >= maxRequests) {
    return false;
  }
  userLimit.count += 1;
  return true;
}

export async function GET(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for') || 'anonymous';
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { success: false, message: 'تجاوزت حد طلبات البحث المسموح به. يُرجى المحاولة بعد دقيقة.' },
        { status: 429 }
      );
    }

    await connectDB();
    const currentUser = await getCurrentUser(req);

    const { searchParams } = new URL(req.url);
    const search = (searchParams.get('q') || searchParams.get('search') || searchParams.get('name') || '').trim();
    const university = searchParams.get('university') || '';
    const faculty = searchParams.get('faculty') || '';
    const department = searchParams.get('department') || '';
    const levelStr = searchParams.get('level') || '';
    const subject = searchParams.get('subject') || '';
    const interests = searchParams.get('interests') || '';
    const section = searchParams.get('section') || 'all';
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10));
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get('limit') || '12', 10)));

    // Base query: filter active students
    const filterQuery: any = { role: 'student' };

    // 1. Combined Search query (matches name, username, email or bio)
    if (search) {
      filterQuery.$or = [
        { name: { $regex: search, $options: 'i' } },
        { username: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }, // Email search PRIVACY: Searching works, but email is NOT exposed in response!
        { bio: { $regex: search, $options: 'i' } },
        { department: { $regex: search, $options: 'i' } },
      ];
    }

    // 2. University combined filter
    if (university) {
      filterQuery.$or = filterQuery.$or || [];
      // Could be ObjectId or String
      filterQuery.university = university;
    }

    // 3. Faculty combined filter
    if (faculty) {
      filterQuery.faculty = faculty;
    }

    // 4. Department combined filter
    if (department) {
      filterQuery.department = { $regex: department, $options: 'i' };
    }

    // 5. Level combined filter
    if (levelStr) {
      const parsedLevel = parseInt(levelStr, 10);
      if (!isNaN(parsedLevel)) {
        filterQuery.level = parsedLevel;
      }
    }

    // Exclude current user from self-discovery if logged in
    if (currentUser) {
      filterQuery._id = { $ne: currentUser._id };
    }

    // Section specific filtering if requested
    if (section === 'same_uni' && currentUser?.university) {
      filterQuery.university = currentUser.university;
    } else if (section === 'same_faculty' && currentUser?.faculty) {
      filterQuery.faculty = currentUser.faculty;
    } else if (section === 'same_dept' && currentUser?.department) {
      filterQuery.department = currentUser.department;
    } else if (section === 'same_level' && currentUser?.level) {
      filterQuery.level = currentUser.level;
    }

    // Execute query with strict projection excluding sensitive fields (email, password, etc.)
    const total = await User.countDocuments(filterQuery);
    const skip = (page - 1) * limit;

    const rawStudents = await User.find(filterQuery)
      .select('name username avatar bio university faculty department level semester XP rank streak followers following createdAt')
      .populate('university', 'name logo')
      .populate('faculty', 'name')
      .lean();

    // Smart Ranking Algorithm
    const currentUniId = currentUser?.university?.toString();
    const currentFacultyId = currentUser?.faculty?.toString();
    const currentDept = currentUser?.department?.toLowerCase() || '';
    const currentLevel = currentUser?.level || 0;
    const currentFollowingSet = new Set(currentUser?.following?.map((id: any) => id.toString()) || []);

    const rankedStudents = rawStudents.map((st: any) => {
      let score = 0;
      const stName = (st.name || '').toLowerCase();
      const stUsername = (st.username || '').toLowerCase();
      const queryLower = search.toLowerCase();

      // Exact name/username match
      if (queryLower && (stName === queryLower || stUsername === queryLower)) {
        score += 1000;
      } else if (queryLower && (stName.includes(queryLower) || stUsername.includes(queryLower))) {
        score += 500;
      }

      // Same Uni
      const stUniId = st.university?._id?.toString() || st.university?.toString();
      if (currentUniId && stUniId === currentUniId) score += 300;

      // Same Faculty
      const stFacId = st.faculty?._id?.toString() || st.faculty?.toString();
      if (currentFacultyId && stFacId === currentFacultyId) score += 200;

      // Same Department
      if (currentDept && st.department && st.department.toLowerCase() === currentDept) score += 150;

      // Same Level
      if (currentLevel && st.level === currentLevel) score += 100;

      // Mutual Connections / Following
      const isFollowing = currentFollowingSet.has(st._id.toString());
      if (isFollowing) score += 50;

      // XP Bonus
      score += Math.min(50, (st.XP || 0) / 10);

      // Common subjects & groups simulation count
      const commonSubjectsCount = (st.level === currentLevel ? 3 : 1) + (stFacId === currentFacultyId ? 2 : 0);
      const commonGroupsCount = (stUniId === currentUniId ? 2 : 0) + (stFacId === currentFacultyId ? 1 : 0);

      return {
        _id: st._id,
        name: st.name,
        username: st.username || `student_${st._id.toString().substring(0, 6)}`,
        avatar: st.avatar || '',
        bio: st.bio || '',
        university: st.university?.name || st.university || 'جامعة المنصورة',
        faculty: st.faculty?.name || st.faculty || 'كلية الحاسبات والذكاء الاصطناعي',
        department: st.department || 'علوم الحاسب',
        level: st.level || 1,
        semester: st.semester || 1,
        XP: st.XP || 0,
        rank: st.rank || 'مبتدئ',
        streak: st.streak || 0,
        followersCount: st.followers ? st.followers.length : 0,
        followingCount: st.following ? st.following.length : 0,
        isFollowing,
        commonSubjectsCount,
        commonGroupsCount,
        rankingScore: score,
      };
    });

    // Sort by ranking score descending
    rankedStudents.sort((a, b) => b.rankingScore - a.rankingScore);

    // Apply pagination slice
    const paginatedStudents = rankedStudents.slice(skip, skip + limit);

    // Discovery Sections Aggregation
    const sameUniSection = rankedStudents.filter(s => s.commonGroupsCount >= 2).slice(0, 6);
    const sameFacultySection = rankedStudents.filter(s => s.faculty === (currentUser?.faculty || 'كلية الحاسبات والذكاء الاصطناعي')).slice(0, 6);
    const sameDeptSection = rankedStudents.filter(s => s.department === (currentUser?.department || 'علوم الحاسب')).slice(0, 6);
    const sameLevelSection = rankedStudents.filter(s => s.level === (currentUser?.level || 1)).slice(0, 6);
    const sameSubjectSection = rankedStudents.filter(s => s.commonSubjectsCount >= 3).slice(0, 6);
    const suggestedSection = rankedStudents.filter(s => !s.isFollowing).slice(0, 6);

    return NextResponse.json({
      success: true,
      students: paginatedStudents,
      sections: {
        sameUni: sameUniSection,
        sameFaculty: sameFacultySection,
        sameDept: sameDeptSection,
        sameLevel: sameLevelSection,
        sameSubject: sameSubjectSection,
        suggested: suggestedSection,
      },
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit) || 1,
      },
    });

  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'حدث خطأ في الخادم أثناء البحث عن الطلاب' },
      { status: 500 }
    );
  }
}
