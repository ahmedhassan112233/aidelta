import { NextRequest, NextResponse } from 'next/server';

const groupsStore = [
  {
    id: 'group_1',
    name: 'مجموعة الداتا ستراكشر والخوارزميات',
    description: 'مجموعة المذاكرة التفاعلية لمادة Data Structures & Algorithms - المستوى الثاني FCAI',
    image: '/groups/ds.png',
    type: 'subject',
    universityId: 'uni_cairo',
    facultyId: 'fac_fcai',
    departmentId: 'dept_cs',
    level: 2,
    subjectId: 'sub_ds',
    subjectName: 'Data Structures',
    ownerId: 'user_me',
    memberCount: 42,
    isPrivate: false,
    pinnedMessage: '📌 تذكير: كويز مراجعة الـ Recursion هيكون بكرة الساعة 8 مساءً على زوم'
  },
  {
    id: 'group_2',
    name: 'دفعة الذكاء الاصطناعي 2026 - جامعة القاهرة',
    description: 'المجموعة الرسمية لطلاب كلية الذكاء الاصطناعي وجامعة القاهرة الدفعة القادمة',
    image: '/groups/ai.png',
    type: 'academic',
    universityId: 'uni_cairo',
    facultyId: 'fac_ai',
    level: 3,
    ownerId: 'user_sara',
    memberCount: 128,
    isPrivate: false,
    pinnedMessage: '📌 جدول امتحانات الميدتيرم أعلن رسمياً على موقع الكلية'
  },
  {
    id: 'group_3',
    name: 'غرفة المذاكرة الجماعية الصامتة 🤫',
    description: 'جلسات بومودورو مركزة للمذاكرة الصامتة والتركيز اليومي',
    image: '/groups/study.png',
    type: 'study_room',
    ownerId: 'user_mohamed',
    memberCount: 65,
    isPrivate: false,
    pinnedMessage: '⏱️ تبدأ الجلسة القادمة الساعة 4 عصرًا'
  }
];

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('q') || '';
    const type = searchParams.get('type');
    const level = searchParams.get('level');
    const universityId = searchParams.get('universityId');

    let filtered = [...groupsStore];

    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(g =>
        g.name.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q) ||
        (g.subjectName && g.subjectName.toLowerCase().includes(q))
      );
    }

    if (type) {
      filtered = filtered.filter(g => g.type === type);
    }

    if (level) {
      filtered = filtered.filter(g => g.level === parseInt(level));
    }

    if (universityId) {
      filtered = filtered.filter(g => g.universityId === universityId);
    }

    const recommended = groupsStore.slice(0, 2);

    return NextResponse.json({
      success: true,
      groups: filtered,
      recommended
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, description, type, universityId, facultyId, level, subjectId } = body;

    if (!name) {
      return NextResponse.json({ success: false, message: 'اسم المجموعة مطلوب' }, { status: 400 });
    }

    const newGroup = {
      id: ,
      name,
      description: description || '',
      image: '/groups/default.png',
      type: type || 'subject',
      universityId,
      facultyId,
      level: level ? parseInt(level) : 1,
      subjectId,
      ownerId: 'user_me',
      memberCount: 1,
      isPrivate: false,
      pinnedMessage: ''
    };

    groupsStore.unshift(newGroup);

    return NextResponse.json({
      success: true,
      message: 'تم إنشاء المجموعة بنجاح',
      group: newGroup
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
