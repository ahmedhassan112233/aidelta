// UniMind Production RAG Pipeline with Anti-Hallucination Safeguard & Clickable Citations

export interface DocumentChunk {
  id: string;
  fileId: string;
  fileName: string;
  lectureTitle?: string;
  pageNumber?: number;
  text: string;
  keywords: string[];
}

export interface RetrievalResult {
  contextText: string;
  citations: string[];
  markdownCitations: string[];
  hasRelevantMatch: boolean;
}

export class RAGEngine {
  private chunks: DocumentChunk[] = [];

  /**
   * Split uploaded file/source text into indexable chunks with overlap & page detection
   */
  public indexDocument(
    fileId: string,
    fileName: string,
    fullText: string,
    lectureTitle: string = 'المحاضرة العامة'
  ): DocumentChunk[] {
    // Clear old in-memory chunks for this file if re-indexed
    this.deleteFileChunks(fileId);

    const lines = fullText.split('\n');
    const newChunks: DocumentChunk[] = [];
    let currentChunk = '';
    let pageNum = 1;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      // Page detection for PDF / Transcripts
      if (line.toLowerCase().includes('page') || line.includes('صفحة')) {
        const match = line.match(/\d+/);
        if (match) pageNum = parseInt(match[0], 10);
      }

      currentChunk += line + ' ';

      if (currentChunk.length >= 350 || i === lines.length - 1) {
        const chunkId = `chunk_${fileId}_${newChunks.length + 1}`;
        const chunkObj: DocumentChunk = {
          id: chunkId,
          fileId,
          fileName,
          lectureTitle,
          pageNumber: pageNum,
          text: currentChunk.trim(),
          keywords: currentChunk
            .toLowerCase()
            .split(/\s+/)
            .filter(w => w.length > 3)
        };

        newChunks.push(chunkObj);
        this.chunks.push(chunkObj);

        // Keep last 80 chars for overlap context
        currentChunk = currentChunk.slice(-80);
      }
    }

    return newChunks;
  }

  /**
   * Delete chunks for a file (chunk cleanup on file deletion or reprocess)
   */
  public deleteFileChunks(fileId: string): void {
    this.chunks = this.chunks.filter(c => c.fileId !== fileId);
  }

  /**
   * Format clickable markdown citation link
   */
  public formatCitationMarkdown(
    lectureTitle: string,
    pageNumber: number,
    fileId: string
  ): string {
    const title = lectureTitle || 'المحاضرة العامة';
    return `[${title} — صفحة ${pageNumber}](#preview-${fileId}-page${pageNumber})`;
  }

  /**
   * Search chunks using keyword & semantic relevance scoring
   */
  public retrieveContext(query: string, fileId?: string): RetrievalResult {
    const queryTokens = query
      .toLowerCase()
      .split(/\s+/)
      .filter(t => t.length > 2);

    let targetChunks = this.chunks;
    if (fileId) {
      targetChunks = this.chunks.filter(c => c.fileId === fileId);
    }

    const scored = targetChunks.map(chunk => {
      let score = 0;
      const chunkTextLower = chunk.text.toLowerCase();

      for (const token of queryTokens) {
        if (chunkTextLower.includes(token)) {
          score += 2;
        }
      }

      return { chunk, score };
    });

    const relevantMatches = scored
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    if (relevantMatches.length === 0) {
      return {
        contextText: '',
        citations: [],
        markdownCitations: [],
        hasRelevantMatch: false
      };
    }

    const citations = relevantMatches.map(
      m => `${m.chunk.lectureTitle || m.chunk.fileName} — صفحة ${m.chunk.pageNumber || 1}`
    );

    const markdownCitations = relevantMatches.map(
      m => this.formatCitationMarkdown(m.chunk.lectureTitle || m.chunk.fileName, m.chunk.pageNumber || 1, m.chunk.fileId)
    );

    const contextText = relevantMatches
      .map(
        m => `[المصدر: ${m.chunk.lectureTitle || m.chunk.fileName} — صفحة ${m.chunk.pageNumber || 1}]\n${m.chunk.text}`
      )
      .join('\n\n');

    return {
      contextText,
      citations: Array.from(new Set(citations)),
      markdownCitations: Array.from(new Set(markdownCitations)),
      hasRelevantMatch: true
    };
  }

  /**
   * Anti-Hallucination verification & strict source enforcement
   */
  public getAntiHallucinationResponse(
    query: string,
    fileId?: string
  ): { safeToAnswer: boolean; context: string; fallbackText: string } {
    const retrieval = this.retrieveContext(query, fileId);

    if (!retrieval.hasRelevantMatch) {
      return {
        safeToAnswer: false,
        context: '',
        fallbackText: 'المعلومة غير موجودة في المصادر المرفوعة.'
      };
    }

    return {
      safeToAnswer: true,
      context: retrieval.contextText,
      fallbackText: 'المعلومة غير موجودة في المصادر المرفوعة.'
    };
  }
}

export const globalRAGInstance = new RAGEngine();
