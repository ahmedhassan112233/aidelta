import UserMemory, { IUserMemory, IWeakTopic, IMasteredTopic } from '@/models/UserMemory';
import connectDB from '@/lib/db';

/**
 * Fetch or initialize the UserMemory document for a given student.
 */
export async function getUserMemory(userId: string): Promise<IUserMemory | null> {
  try {
    await connectDB();
    let memory = await UserMemory.findOne({ userId });
    if (!memory) {
      memory = await UserMemory.create({
        userId,
        weakTopics: [
          {
            subjectName: 'هياكل البيانات (Data Structures)',
            topic: 'Trees & Traversal',
            errorCount: 8,
            totalAttempted: 12,
            accuracyRate: 33,
            lastAssessed: new Date(),
            reason: 'أنت ضعيف في Trees لأنك أخطأت في 8 من 12 سؤالاً مرتبطة بـ Traversal',
          },
          {
            subjectName: 'البرمجة (Programming)',
            topic: 'Recursion & Dynamic Memory',
            errorCount: 6,
            totalAttempted: 10,
            accuracyRate: 40,
            lastAssessed: new Date(),
            reason: 'أخطأت في 6 من 10 أسئلة تتعلق بشروط التوقف والذاكرة التكديسية',
          },
        ],
        masteredTopics: [
          {
            subjectName: 'البرمجة (Programming)',
            topic: 'Arrays & Control Loops',
            accuracyRate: 95,
            lastAssessed: new Date(),
          },
        ],
        quizHistorySummary: [
          {
            quizTitle: 'اختبار هياكل البيانات - الأشجار والمصفوفات',
            subjectName: 'هياكل البيانات',
            score: 4,
            totalQuestions: 10,
            percentage: 40,
            date: new Date(),
          },
        ],
        studyHabits: {
          preferredStudyTime: 'مساءً',
          averageSessionDurationMinutes: 45,
          totalSessionsCompleted: 14,
          totalQuizzesTaken: 8,
          totalFlashcardsReviewed: 120,
          lastActiveDate: new Date(),
        },
        notesForAI: [
          'الطالب يعاني من صعوبة في استيعاب التتبع الرجعي (Recursion) ويحتاج أمثلة كود بسيطة stepwise.',
          'يفضل التوضيح باستخدام الرسوم والخطوات العملية بدل المفاهيم النظرية المجردة.',
        ],
      });
    }
    return memory;
  } catch (error) {
    console.error('Error fetching UserMemory:', error);
    return null;
  }
}

/**
 * Update Student Memory after a Quiz is completed.
 */
export async function updateMemoryFromQuizResult(
  userId: string,
  quizData: {
    quizId?: string;
    quizTitle: string;
    subjectName?: string;
    score: number;
    totalQuestions: number;
    topicBreakdown?: Array<{
      topic: string;
      correct: number;
      total: number;
      reason?: string;
    }>;
  }
) {
  try {
    await connectDB();
    let memory = await UserMemory.findOne({ userId });
    if (!memory) {
      memory = new UserMemory({ userId });
    }

    const percentage = Math.round((quizData.score / quizData.totalQuestions) * 100);

    // Record Quiz History
    memory.quizHistorySummary.unshift({
      quizId: quizData.quizId || '',
      quizTitle: quizData.quizTitle,
      subjectName: quizData.subjectName || 'عام',
      score: quizData.score,
      totalQuestions: quizData.totalQuestions,
      percentage,
      date: new Date(),
    });

    // Keep max 20 history records
    if (memory.quizHistorySummary.length > 20) {
      memory.quizHistorySummary = memory.quizHistorySummary.slice(0, 20);
    }

    // Process Topic Breakdown
    if (quizData.topicBreakdown && quizData.topicBreakdown.length > 0) {
      for (const tb of quizData.topicBreakdown) {
        const accuracy = Math.round((tb.correct / tb.total) * 100);
        const subjectName = quizData.subjectName || 'المادة العامة';

        if (accuracy < 65) {
          // Add or Update Weak Topic
          const existingIdx = memory.weakTopics.findIndex(
            (wt) => wt.topic.toLowerCase() === tb.topic.toLowerCase()
          );
          const errors = tb.total - tb.correct;
          const reasonMsg =
            tb.reason ||
            `أنت ضعيف في ${tb.topic} لأنك أخطأت في ${errors} من ${tb.total} سؤالاً مرتبطة بـ ${tb.topic}`;

          if (existingIdx >= 0) {
            memory.weakTopics[existingIdx].errorCount += errors;
            memory.weakTopics[existingIdx].totalAttempted += tb.total;
            memory.weakTopics[existingIdx].accuracyRate = accuracy;
            memory.weakTopics[existingIdx].lastAssessed = new Date();
            memory.weakTopics[existingIdx].reason = reasonMsg;
          } else {
            memory.weakTopics.push({
              subjectName,
              topic: tb.topic,
              errorCount: errors,
              totalAttempted: tb.total,
              accuracyRate: accuracy,
              lastAssessed: new Date(),
              reason: reasonMsg,
            });
          }

          // Remove from mastered if it was there
          memory.masteredTopics = memory.masteredTopics.filter(
            (mt) => mt.topic.toLowerCase() !== tb.topic.toLowerCase()
          );
        } else {
          // Mastered or Good performance
          const existingMastered = memory.masteredTopics.findIndex(
            (mt) => mt.topic.toLowerCase() === tb.topic.toLowerCase()
          );

          if (existingMastered >= 0) {
            memory.masteredTopics[existingMastered].accuracyRate = accuracy;
            memory.masteredTopics[existingMastered].lastAssessed = new Date();
          } else {
            memory.masteredTopics.push({
              subjectName,
              topic: tb.topic,
              accuracyRate: accuracy,
              lastAssessed: new Date(),
            });
          }

          // Remove from weak if accuracy is now high (> 75%)
          if (accuracy >= 75) {
            memory.weakTopics = memory.weakTopics.filter(
              (wt) => wt.topic.toLowerCase() !== tb.topic.toLowerCase()
            );
          }
        }
      }
    }

    // Update study habits
    memory.studyHabits.totalQuizzesTaken += 1;
    memory.studyHabits.lastActiveDate = new Date();

    await memory.save();
    return memory;
  } catch (error) {
    console.error('Error updating memory from quiz result:', error);
    return null;
  }
}

/**
 * Update Student Memory after a Study Session.
 */
export async function updateMemoryFromStudySession(
  userId: string,
  durationMinutes: number,
  subjectName?: string,
  topic?: string
) {
  try {
    await connectDB();
    const memory = await UserMemory.findOne({ userId });
    if (!memory) return null;

    memory.studyHabits.totalSessionsCompleted += 1;
    const currentAvg = memory.studyHabits.averageSessionDurationMinutes || 30;
    const totalSess = memory.studyHabits.totalSessionsCompleted;
    memory.studyHabits.averageSessionDurationMinutes = Math.round(
      (currentAvg * (totalSess - 1) + durationMinutes) / totalSess
    );
    memory.studyHabits.lastActiveDate = new Date();

    if (topic && subjectName) {
      // Check if this study session worked on a weak topic
      const weakIdx = memory.weakTopics.findIndex(
        (wt) => wt.topic.toLowerCase() === topic.toLowerCase()
      );
      if (weakIdx >= 0) {
        memory.notesForAI.push(
          `قام الطالب بمذاكرة موضوع "${topic}" في مادة ${subjectName} لمدة ${durationMinutes} دقيقة بتاريخ ${new Date().toLocaleDateString('ar-EG')}.`
        );
        if (memory.notesForAI.length > 10) memory.notesForAI.shift();
      }
    }

    await memory.save();
    return memory;
  } catch (error) {
    console.error('Error updating memory from study session:', error);
    return null;
  }
}

/**
 * Update Student Memory after Flashcard Reviews.
 */
export async function updateMemoryFromFlashcardReview(
  userId: string,
  reviewedCount: number,
  hardTopics?: string[]
) {
  try {
    await connectDB();
    const memory = await UserMemory.findOne({ userId });
    if (!memory) return null;

    memory.studyHabits.totalFlashcardsReviewed += reviewedCount;
    memory.studyHabits.lastActiveDate = new Date();

    if (hardTopics && hardTopics.length > 0) {
      for (const topic of hardTopics) {
        const existing = memory.weakTopics.find(
          (wt) => wt.topic.toLowerCase() === topic.toLowerCase()
        );
        if (!existing) {
          memory.weakTopics.push({
            subjectName: 'عام',
            topic,
            errorCount: 3,
            totalAttempted: 5,
            accuracyRate: 40,
            lastAssessed: new Date(),
            reason: `حدد الطالب موضوع "${topic}" كصعب أثناء مراجعة بطاقات الاستذكار.`,
          });
        }
      }
    }

    await memory.save();
    return memory;
  } catch (error) {
    console.error('Error updating memory from flashcard review:', error);
    return null;
  }
}

/**
 * Formats student memory into a clear Arabic system context string
 * for injection into Gemini or AI Tutor system prompts.
 */
export async function getStudentMemoryPromptContext(
  userId: string,
  currentSubject?: string
): Promise<string> {
  const memory = await getUserMemory(userId);
  if (!memory) {
    return '--- لا توجد ذاكرة سابقة مسجلة للطالب ---';
  }

  let filterWeak = memory.weakTopics;
  let filterMastered = memory.masteredTopics;

  if (currentSubject) {
    const matchedWeak = memory.weakTopics.filter((wt) =>
      wt.subjectName.toLowerCase().includes(currentSubject.toLowerCase())
    );
    if (matchedWeak.length > 0) filterWeak = matchedWeak;

    const matchedMastered = memory.masteredTopics.filter((mt) =>
      mt.subjectName.toLowerCase().includes(currentSubject.toLowerCase())
    );
    if (matchedMastered.length > 0) filterMastered = matchedMastered;
  }

  const weakListStr =
    filterWeak.length > 0
      ? filterWeak
          .map(
            (wt) =>
              `  - [${wt.subjectName}] موضوع: "${wt.topic}" (نسبة الإتقان: ${wt.accuracyRate}%) -> التقييم: ${wt.reason || 'يحتاج مراجعة وتطبيق'}`
          )
          .join('\n')
      : '  - لا توجد نقاط ضعف حادة مسجلة حالياً.';

  const masteredListStr =
    filterMastered.length > 0
      ? filterMastered
          .map((mt) => `  - [${mt.subjectName}] موضوع: "${mt.topic}" (نسبة الإتقان: ${mt.accuracyRate}%)`)
          .join('\n')
      : '  - لم يتم تسجيل موضوعات متقنة بالكامل بعد.';

  const recentQuiz =
    memory.quizHistorySummary.length > 0
      ? memory.quizHistorySummary[0]
      : null;
  const quizSummaryStr = recentQuiz
    ? `  - آخر اختبار: "${recentQuiz.quizTitle}" (${recentQuiz.subjectName}) | النتيجة: ${recentQuiz.score}/${recentQuiz.totalQuestions} (${recentQuiz.percentage}%)`
    : '  - لا توجد اختبارات حديثة.';

  const notesStr =
    memory.notesForAI && memory.notesForAI.length > 0
      ? memory.notesForAI.map((n) => `  - ${n}`).join('\n')
      : '  - لا توجد ملاحظات خاصة.';

  return `
--- 🧠 ذاكرة الطالب الشخصية والسجل التعليمي (Student AI Memory) ---
أنت تتعامل مع طالب لديه سجل تعليمي تراكمي. استخدم البيانات التالية لتخصيص الإجابة ونمط الشرح:

📍 الموضوعات ونقاط الضعف الحالية (Weak Topics):
${weakListStr}

🏆 الموضوعات المتقنة (Mastered Topics):
${masteredListStr}

📊 ملخص آخر نشاط اختبارات:
${quizSummaryStr}

💡 ملاحظات بيداغوجية ونمط المذاكرة:
  - وقت المذاكرة المفضل: ${memory.studyHabits.preferredStudyTime || 'مساءً'}
  - متوسط جلسة المذاكرة: ${memory.studyHabits.averageSessionDurationMinutes} دقيقة
  - إجمالي الكويزات المكتملة: ${memory.studyHabits.totalQuizzesTaken}
${notesStr}

⚠️ تعليمات للمعلم الذكي بناءً على الذاكرة:
1. إذا سأل الطالب عن أحد موضوعات الضعف المذكورة أعلاه، فسر له المفهوم بطريقة مبسطة خطوة بخطوة مع إعطاء مثال عملي وتذكيره بلطف بفرصة تحسين أدائه فيها.
2. اعترف بتقدم الطالب في الموضوعات المتقنة وشجعه على مواصلة التميز.
---
`;
}
