import dbConnect from '../src/lib/db';
import Notebook from '../src/models/Notebook';

export async function testSubagent4() {
  console.log('Testing Subagent 4 UniMind Studio Unified Context & Compare Sources...');
  
  // Test Notebook model schema fields
  const nb = new Notebook({
    userId: '60c72b2f9b1d8b2b88888888',
    title: 'Studio Test Notebook',
    sourceCache: [
      {
        fileId: 'f1',
        fileName: 'Lecture1.pdf',
        fileType: 'pdf',
        extractedText: 'Hashing and Binary Search Trees content sample',
        pageCount: 15,
        extractedAt: new Date()
      }
    ]
  });

  if (nb.sourceCache && nb.sourceCache.length > 0 && nb.sourceCache[0].fileName === 'Lecture1.pdf') {
    console.log('  [PASS] Notebook sourceCache schema supports cached extractions');
  } else {
    console.error('  [FAIL] Notebook sourceCache schema failed');
  }
}

testSubagent4().catch(console.error);
