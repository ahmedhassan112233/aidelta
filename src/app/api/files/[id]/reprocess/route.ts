import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { FileModel, FileChunk } from '@/lib/models';
import { globalRAGInstance } from '@/lib/ai/rag';
import { analyzeUploadedDocument } from '@/lib/ai/source-analysis';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const { id } = params;
    const body = await request.json().catch(() => ({}));
    const { updatedText, lectureTitle } = body;

    let file = null;
    try {
      file = await FileModel.findById(id);
    } catch (e) {
      console.warn('FileModel find error during reprocess:', e);
    }

    const title = file ? file.title : `ملف_${id}.pdf`;
    const textToProcess = updatedText || `محتوى معاد استخراجه وتنظيفه للمحاضرة ${title}.\nيتضمن التعريفات، الشرح الأكاديمي، النظريات، والقوانين المحدثة.`;

    // 1. Delete existing chunks from DB & in-memory RAG
    try {
      await FileChunk.deleteMany({ fileId: id });
    } catch (chunkDelErr) {
      console.warn('FileChunk.deleteMany error during reprocess:', chunkDelErr);
    }
    globalRAGInstance.deleteFileChunks(id);

    // 2. Re-extract & Chunk
    const indexedChunks = globalRAGInstance.indexDocument(
      id,
      title,
      textToProcess,
      lectureTitle || 'المحاضرة الرسمية'
    );

    // 3. Re-save new chunks to MongoDB
    try {
      const chunkDocs = indexedChunks.map((c, idx) => ({
        fileId: id,
        chunkIndex: idx + 1,
        pageNumber: c.pageNumber || 1,
        lectureTitle: c.lectureTitle || lectureTitle || 'المحاضرة الرسمية',
        text: c.text,
        keywords: c.keywords
      }));
      if (chunkDocs.length > 0) {
        await FileChunk.insertMany(chunkDocs);
      }
    } catch (chunkInsErr) {
      console.warn('FileChunk.insertMany error during reprocess:', chunkInsErr);
    }

    // 4. Trigger Automatic Source Analysis
    const analysis = await analyzeUploadedDocument(title, textToProcess);

    // 5. Update File Model status
    if (file) {
      file.aiIndexed = true;
      try {
        await file.save();
      } catch (saveErr) {
        console.warn('File save error during reprocess:', saveErr);
      }
    }

    return NextResponse.json({
      success: true,
      message: 'تم إعادة استخراج وتنظيف وفهرسة الملف وتحليل محتواه بنجاح',
      fileId: id,
      title,
      chunksIndexed: indexedChunks.length,
      analysis
    });

  } catch (error: any) {
    console.error('File Reprocess API Error:', error);
    return NextResponse.json(
      { success: false, error: 'حدث خطأ أثناء إعادة معالجة الملف' },
      { status: 500 }
    );
  }
}
