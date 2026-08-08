'use client';

import React, { useState } from 'react';
import { Copy, Check, ExternalLink, Code } from 'lucide-react';

interface MarkdownRendererProps {
  content: string;
  onCitationClick?: (fileId: string, pageNumber: number, title?: string) => void;
}

export default function MarkdownRenderer({ content, onCitationClick }: MarkdownRendererProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (codeText: string, id: string) => {
    navigator.clipboard.writeText(codeText);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const renderTextWithCitations = (text: string) => {
    const citationRegex = /\[([^\]]+)\]\((#preview-([^)]+)-page(\d+)|#preview-page(\d+)|[^)]+)\)|\[(المحاضرة\s*\d+\s*—?\s*صفحة\s*\d+)\]/g;

    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = citationRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(text.substring(lastIndex, match.index));
      }

      const label = match[1] || match[6] || 'مرجع المادة';
      let fileId = 'file_demo_1';
      let pageNum = 12;

      if (match[3] && match[4]) {
        fileId = match[3];
        pageNum = parseInt(match[4], 10);
      } else if (match[5]) {
        pageNum = parseInt(match[5], 10);
      } else {
        const pageMatch = label.match(/صفحة\s*(\d+)/);
        if (pageMatch) pageNum = parseInt(pageMatch[1], 10);
      }

      parts.push(
        <button
          key={`cit_${match.index}`}
          onClick={() => onCitationClick && onCitationClick(fileId, pageNum, label)}
          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 my-0.5 rounded-full text-xs font-semibold bg-sky-500/15 text-sky-300 border border-sky-500/30 hover:bg-sky-500/30 hover:border-sky-400 transition cursor-pointer shadow-xs"
          title="انقر لمعاينة المصدر المرجعي في الـ PDF"
        >
          <span>📌 {label}</span>
          <ExternalLink className="w-3 h-3 text-sky-400" />
        </button>
      );

      lastIndex = citationRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(text.substring(lastIndex));
    }

    return parts;
  };

  const lines = content.split('
');
  const elements: React.ReactNode[] = [];
  let inCodeBlock = false;
  let codeLanguage = '';
  let codeBuffer: string[] = [];
  let codeBlockId = 0;

  let inTable = false;
  let tableHeader: string[] = [];
  let tableRows: string[][] = [];

  const flushTable = () => {
    if (tableHeader.length > 0) {
      elements.push(
        <div key={`tbl_${elements.length}`} className="my-4 overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/60 shadow-md">
          <table className="w-full text-right text-xs md:text-sm text-slate-200 border-collapse">
            <thead className="bg-slate-800/90 text-sky-300 font-bold border-b border-slate-700">
              <tr>
                {tableHeader.map((th, idx) => (
                  <th key={idx} className="px-4 py-3 border-x border-slate-700/50">
                    {th.trim()}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {tableRows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-800/40 transition">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-4 py-2.5 border-x border-slate-800/50">
                      {renderTextWithCitations(cell.trim())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      tableHeader = [];
      tableRows = [];
    }
    inTable = false;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.trim().startsWith('```')) {
      if (inCodeBlock) {
        const codeText = codeBuffer.join('
');
        const currentId = `code_${codeBlockId++}`;
        elements.push(
          <div key={currentId} className="my-4 rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 font-mono text-xs shadow-lg">
            <div className="bg-slate-800/90 px-4 py-2 flex justify-between items-center text-slate-400 border-b border-slate-700/60">
              <div className="flex items-center gap-2 text-sky-400 font-semibold">
                <Code className="w-4 h-4" />
                <span>{codeLanguage || 'كود برمجي'}</span>
              </div>
              <button
                onClick={() => handleCopyCode(codeText, currentId)}
                className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-slate-700/60 hover:bg-slate-700 text-slate-200 transition"
              >
                {copiedCode === currentId ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">تم النسخ</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>نسخ الكود</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 overflow-x-auto text-sky-200 dir-ltr text-left leading-relaxed font-mono">
              <code>{codeText}</code>
            </pre>
          </div>
        );
        codeBuffer = [];
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
        codeLanguage = line.trim().replace('```', '').trim();
      }
      continue;
    }

    if (inCodeBlock) {
      codeBuffer.push(line);
      continue;
    }

    if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
      const cells = line.split('|').filter((_, idx, arr) => idx > 0 && idx < arr.length - 1);
      if (line.includes('---')) {
        continue;
      }
      if (!inTable) {
        inTable = true;
        tableHeader = cells;
      } else {
        tableRows.push(cells);
      }
      continue;
    } else if (inTable) {
      flushTable();
    }

    if (line.startsWith('### ')) {
      elements.push(
        <h3 key={i} className="text-lg font-bold text-white mt-5 mb-2 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-sky-400"></span>
          {renderTextWithCitations(line.replace('### ', ''))}
        </h3>
      );
      continue;
    }
    if (line.startsWith('#### ')) {
      elements.push(
        <h4 key={i} className="text-base font-bold text-sky-300 mt-4 mb-2">
          {renderTextWithCitations(line.replace('#### ', ''))}
        </h4>
      );
      continue;
    }

    if (line.trim().startsWith('* ') || line.trim().startsWith('- ')) {
      elements.push(
        <li key={i} className="mr-4 my-1 text-slate-200 list-disc marker:text-sky-400 leading-relaxed">
          {renderTextWithCitations(line.trim().substring(2))}
        </li>
      );
      continue;
    }

    const numMatch = line.trim().match(/^(\d+)\.\s+(.+)/);
    if (numMatch) {
      elements.push(
        <div key={i} className="flex items-start gap-2.5 my-1.5 text-slate-200 leading-relaxed">
          <span className="bg-sky-500/20 text-sky-300 font-bold text-xs px-2 py-0.5 rounded-md min-w-[24px] text-center border border-sky-500/30">
            {numMatch[1]}
          </span>
          <span>{renderTextWithCitations(numMatch[2])}</span>
        </div>
      );
      continue;
    }

    if (!line.trim()) {
      elements.push(<div key={i} className="h-2"></div>);
      continue;
    }

    elements.push(
      <p key={i} className="my-1.5 text-slate-200 leading-relaxed text-sm md:text-base">
        {renderTextWithCitations(line)}
      </p>
    );
  }

  if (inTable) {
    flushTable();
  }

  return (
    <div className="space-y-1 text-slate-200 dir-rtl text-right font-sans">
      {elements}
    </div>
  );
}
