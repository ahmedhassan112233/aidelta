import { NextRequest, NextResponse } from 'next/server';
import { analyzeUploadedDocument } from '@/lib/ai/source-analysis';
import { globalRAGInstance } from '@/lib/ai/rag';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fileId, fileName, fileText, lectureTitle } = body;

    if (!fileName || !fileText) {
      return NextResponse.json(
        { error: 'مطلوب اسم الملف ونصه للتنسيق والتحليل' },
        { status: 400 }
      );
    }

    // Index chunks into RAG pipeline
    const indexedChunks = globalRAGInstance.indexDocument(
      fileId || 'file_' + Date.now(),
      fileName,
      fileText,
      lectureTitle || 'المحاضرة العامة'
    );

    // Perform Source Analysis
    const analysis = await analyzeUploadedDocument(fileName, fileText);

    return NextResponse.json({
      success: true,
      fileId: fileId || 'file_' + Date.now(),
      fileName,
      chunksIndexed: indexedChunks.length,
      analysis
    });
  } catch (error) {
    console.error('File Analysis API Error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ أثناء تحليل المستند المرفوع' },
      { status: 500 }
    );
  }
}
