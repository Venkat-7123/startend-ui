import React, { useState } from 'react';
import { FileNode } from '../../types';
import {
  Search,
  X,
  ChevronRight,
  ChevronDown,
  FileCode2,
  FileText,
  FileJson,
  FileType,
  File,
  CaseSensitive,
} from 'lucide-react';

interface SearchSidebarProps {
  files: FileNode[];
  onSelectFile: (file: FileNode) => void;
  onClose: () => void;
}

export const SearchSidebar: React.FC<SearchSidebarProps> = ({
  files,
  onSelectFile,
  onClose,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [replaceTerm, setReplaceTerm] = useState('');
  const [isCaseSensitive, setIsCaseSensitive] = useState(false);
  const [showReplace, setShowReplace] = useState(false);

  // Recursively collect all files with matches
  const flattenFiles = (nodeList: FileNode[]): FileNode[] => {
    let result: FileNode[] = [];
    for (const node of nodeList) {
      if (!node.isFolder) result.push(node);
      if (node.children) result = result.concat(flattenFiles(node.children));
    }
    return result;
  };

  const allFiles = flattenFiles(files);

  interface MatchResult {
    file: FileNode;
    lines: { lineNum: number; text: string }[];
  }

  const results: MatchResult[] = [];

  if (searchTerm.trim().length > 1) {
    allFiles.forEach((file) => {
      const content = file.content || '';
      const lines = content.split('\n');
      const matchedLines: { lineNum: number; text: string }[] = [];

      lines.forEach((line, index) => {
        const matches = isCaseSensitive
          ? line.includes(searchTerm)
          : line.toLowerCase().includes(searchTerm.toLowerCase());
        if (matches) {
          matchedLines.push({ lineNum: index + 1, text: line.trim() });
        }
      });

      if (matchedLines.length > 0) {
        results.push({ file, lines: matchedLines });
      }
    });
  }

  const totalMatches = results.reduce((acc, r) => acc + r.lines.length, 0);

  const getFileIcon = (fileName: string) => {
    if (fileName.endsWith('.tsx') || fileName.endsWith('.ts')) {
      return <FileCode2 size={13} className="text-zinc-400 flex-shrink-0" strokeWidth={1.8} />;
    }
    if (fileName.endsWith('.css')) {
      return <FileType size={13} className="text-zinc-400 flex-shrink-0" strokeWidth={1.8} />;
    }
    if (fileName.endsWith('.json')) {
      return <FileJson size={13} className="text-zinc-400 flex-shrink-0" strokeWidth={1.8} />;
    }
    if (fileName.endsWith('.md')) {
      return <FileText size={13} className="text-zinc-400 flex-shrink-0" strokeWidth={1.8} />;
    }
    return <File size={13} className="text-zinc-400 flex-shrink-0" strokeWidth={1.8} />;
  };

  return (
    <aside className="w-full h-full border-r border-white/[0.08] bg-[#0c0c10] flex flex-col flex-shrink-0 select-none z-10 font-sans">
      {/* Header */}
      <div className="h-9 border-b border-white/[0.08] flex items-center justify-between px-3 text-[11px] font-bold tracking-[0.06em] uppercase text-zinc-400 bg-[#0f0f14]">
        <div className="flex items-center gap-1.5">
          <Search size={13} className="text-zinc-400" strokeWidth={2} />
          <span className="text-zinc-200">SEARCH FILES</span>
        </div>
        <button
          onClick={onClose}
          className="w-6 h-6 flex items-center justify-center hover:text-white text-zinc-500 rounded-md hover:bg-white/[0.06] cursor-pointer transition-colors"
          title="Close Search"
        >
          <X size={13} strokeWidth={2} />
        </button>
      </div>

      {/* Search Input Box */}
      <div className="p-3 border-b border-white/[0.06] space-y-2 bg-[#0e0e12]">
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search symbols, text..."
            className="w-full bg-[#141419] border border-white/[0.1] focus:border-[#00f2ff] text-[12px] font-mono text-white px-2.5 py-1.5 rounded-lg outline-none pr-9 shadow-inner"
            autoFocus
          />
          <button
            onClick={() => setIsCaseSensitive(!isCaseSensitive)}
            className={`absolute right-1.5 top-1.5 p-1 rounded cursor-pointer transition-colors ${
              isCaseSensitive
                ? 'bg-cyan-400/20 text-[#00f2ff] border border-cyan-400/30'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
            title="Match Case (Aa)"
          >
            <CaseSensitive size={13} strokeWidth={2} />
          </button>
        </div>

        <button
          onClick={() => setShowReplace(!showReplace)}
          className="text-[11px] text-zinc-400 hover:text-zinc-200 flex items-center gap-1 cursor-pointer font-mono"
        >
          {showReplace ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          <span>Replace</span>
        </button>

        {showReplace && (
          <div className="space-y-2 pt-1 animate-fade-in">
            <input
              type="text"
              value={replaceTerm}
              onChange={(e) => setReplaceTerm(e.target.value)}
              placeholder="Replace with..."
              className="w-full bg-[#141419] border border-white/[0.1] focus:border-[#00f2ff] text-[12px] font-mono text-white px-2.5 py-1.5 rounded-lg outline-none shadow-inner"
            />
            <div className="flex justify-end gap-1.5">
              <button className="px-2.5 py-1 text-[11px] bg-white/[0.05] hover:bg-white/[0.08] text-zinc-300 rounded-md border border-white/[0.08] cursor-pointer font-mono">
                Replace All
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Results Header */}
      <div className="px-3 py-1.5 border-b border-white/[0.06] text-[10px] font-mono text-zinc-500 flex items-center justify-between bg-[#0b0b0e]">
        <span>
          {searchTerm.trim().length > 1
            ? `${totalMatches} matches in ${results.length} files`
            : 'Type to search workspace'}
        </span>
      </div>

      {/* Results List */}
      <div className="flex-1 overflow-y-auto py-1 font-mono">
        {results.map((res) => (
          <div key={res.file.id} className="border-b border-white/[0.04] pb-1">
            <button
              onClick={() => onSelectFile(res.file)}
              className="w-full flex items-center justify-between px-3 py-1.5 text-[12px] text-zinc-200 hover:text-white hover:bg-white/[0.04] cursor-pointer text-left font-medium"
            >
              <div className="flex items-center gap-1.5 truncate">
                {getFileIcon(res.file.name)}
                <span className="truncate">{res.file.name}</span>
              </div>
              <span className="text-[10px] bg-white/[0.06] text-zinc-400 px-1.5 py-0.2 rounded-full shrink-0 font-mono">
                {res.lines.length}
              </span>
            </button>

            <div className="pl-6 pr-2 space-y-0.5">
              {res.lines.map((line, idx) => (
                <div
                  key={idx}
                  onClick={() => onSelectFile(res.file)}
                  className="text-[11px] text-zinc-400 hover:text-white hover:bg-white/[0.04] px-1.5 py-1 rounded cursor-pointer truncate flex items-center gap-2"
                >
                  <span className="text-zinc-600 text-[10px] w-4 shrink-0 text-right">
                    {line.lineNum}
                  </span>
                  <span className="truncate font-sans text-[12px] text-zinc-300">
                    {line.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};
