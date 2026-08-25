import React, { useRef } from 'react';
import Editor, { Monaco } from '@monaco-editor/react';
import { FileNode } from '../../types';
import { FileIcon } from '../common/FileTreeIcons';
import {
  X,
  Code2,
  FolderOpen,
  ChevronRight,
} from 'lucide-react';

interface ExplorerCodeViewProps {
  selectedFile: FileNode | null;
  openFiles: FileNode[];
  projectName?: string;
  onSelectFile: (file: FileNode) => void;
  onCloseFileTab: (fileId: string) => void;
  onCloseAllTabs: () => void;
  onCodeChange: (fileId: string, newCode: string) => void;
  isMinimapEnabled?: boolean;
  isWordWrapEnabled?: boolean;
  fontSize?: string;
  onOpenFileFromTree?: () => void;
}

export const ExplorerCodeView: React.FC<ExplorerCodeViewProps> = ({
  selectedFile,
  openFiles,
  projectName = 'zen-gallery-app',
  onSelectFile,
  onCloseFileTab,
  onCloseAllTabs,
  onCodeChange,
  isMinimapEnabled = false,
  isWordWrapEnabled = true,
  fontSize = '13px',
}) => {
  const editorRef = useRef<any>(null);

  const numericFontSize = parseInt(fontSize.replace('px', ''), 10) || 13;

  const handleEditorWillMount = (monaco: Monaco) => {
    monaco.editor.defineTheme('startend-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '5c6370', fontStyle: 'italic' },
        { token: 'keyword', foreground: 'c678dd', fontStyle: 'bold' },
        { token: 'identifier', foreground: 'e5e1e4' },
        { token: 'string', foreground: '98c379' },
        { token: 'number', foreground: 'd19a66' },
        { token: 'type', foreground: '61afef' },
        { token: 'function', foreground: '61afef' },
        { token: 'tag', foreground: 'e06c75' },
        { token: 'attribute.name', foreground: 'd19a66' },
      ],
      colors: {
        'editor.background': '#0b0b0e',
        'editor.foreground': '#e5e1e4',
        'editorCursor.foreground': '#00f2ff',
        'editor.lineHighlightBackground': '#14141d',
        'editorLineNumber.foreground': '#49495a',
        'editorLineNumber.activeForeground': '#00f2ff',
        'editorIndentGuide.background': '#1b1b26',
        'editorIndentGuide.activeBackground': '#34344a',
        'editor.selectionBackground': '#264f78',
        'editor.inactiveSelectionBackground': '#1b2f4a',
      },
    });
  };

  const handleEditorDidMount = (editor: any) => {
    editorRef.current = editor;
  };

  const getMonacoLanguage = (fileName: string) => {
    if (fileName.endsWith('.tsx') || fileName.endsWith('.ts')) return 'typescript';
    if (fileName.endsWith('.jsx') || fileName.endsWith('.js')) return 'javascript';
    if (fileName.endsWith('.json')) return 'json';
    if (fileName.endsWith('.css')) return 'css';
    if (fileName.endsWith('.html')) return 'html';
    if (fileName.endsWith('.md')) return 'markdown';
    return 'plaintext';
  };

  const hasOpenTabs = openFiles.length > 0 && selectedFile !== null;

  return (
    <div className="flex-1 flex overflow-hidden bg-[#0b0b0e] relative">
      {/* Central Editor Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#0b0b0e] relative">
        {/* Open File Tabs Header */}
        {openFiles.length > 0 ? (
          <div className="h-8 border-b border-white/[0.08] bg-[#101015] flex items-center justify-between px-1 overflow-x-auto select-none font-sans">
            <div className="flex items-center h-full overflow-x-auto min-w-0">
              {openFiles.map((f) => {
                const isTabActive = selectedFile?.id === f.id;
                return (
                  <div
                    key={f.id}
                    onClick={() => onSelectFile(f)}
                    className={`h-full flex items-center gap-2 px-3 font-sans text-[13px] border-r border-white/[0.06] cursor-pointer transition-colors shrink-0 group ${
                      isTabActive
                        ? 'bg-[#0b0b0e] text-zinc-100 font-semibold border-b border-b-cyan-400'
                        : 'bg-[#121217] text-zinc-400 font-medium hover:text-zinc-200 hover:bg-[#16161d]'
                    }`}
                  >
                    <FileIcon fileName={f.name} size={15} />
                    <span className="truncate max-w-[130px]">
                      {f.name}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onCloseFileTab(f.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 hover:text-rose-400 hover:bg-white/[0.1] rounded p-0.5 ml-0.5 transition-all cursor-pointer text-zinc-400"
                      title="Close Tab"
                    >
                      <X size={11} strokeWidth={2.2} />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Close All Action */}
            {openFiles.length > 1 && (
              <button
                onClick={onCloseAllTabs}
                className="px-2 py-0.5 font-sans text-[11px] font-medium text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.06] rounded transition-colors whitespace-nowrap mr-1 cursor-pointer shrink-0"
                title="Close all tabs"
              >
                Close All
              </button>
            )}
          </div>
        ) : null}

        {/* If tabs are open, show Breadcrumb + Monaco Editor */}
        {hasOpenTabs ? (
          <>
            {/* Breadcrumb Path Bar */}
            <div className="h-6 border-b border-white/[0.06] bg-[#0d0d11] px-3 flex items-center justify-between font-mono text-[11px] text-zinc-400 select-none flex-shrink-0">
              <div className="flex items-center gap-1 truncate">
                <span className="text-zinc-500 font-medium">{projectName}</span>
                <ChevronRight size={11} className="text-zinc-600" />
                <span className="text-zinc-300 truncate font-medium">
                  {selectedFile.path}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-white/[0.04] text-zinc-400 border border-white/[0.06]">
                  {selectedFile.language || 'typescript'}
                </span>
              </div>
            </div>

            {/* Monaco Editor Container */}
            <div className="flex-1 w-full relative">
              <Editor
                height="100%"
                language={getMonacoLanguage(selectedFile.name)}
                value={selectedFile.content || ''}
                theme="startend-dark"
                beforeMount={handleEditorWillMount}
                onMount={handleEditorDidMount}
                onChange={(val) => {
                  if (selectedFile && val !== undefined) {
                    onCodeChange(selectedFile.id, val);
                  }
                }}
                options={{
                  fontSize: numericFontSize,
                  fontFamily: "'Geist Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                  lineHeight: 22,
                  minimap: { enabled: isMinimapEnabled },
                  wordWrap: isWordWrapEnabled ? 'on' : 'off',
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  tabSize: 2,
                  cursorBlinking: 'smooth',
                  cursorSmoothCaretAnimation: 'on',
                  lineNumbers: 'on',
                  renderLineHighlight: 'all',
                  padding: { top: 10, bottom: 10 },
                }}
              />
            </div>
          </>
        ) : (
          /* Default Empty State When No Tabs Are Open */
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center select-none bg-[#0a0a0d] relative overflow-hidden">
            {/* Ambient subtle glow */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] pointer-events-none opacity-20 blur-[90px]"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(0, 242, 255, 0.15) 0%, transparent 70%)',
              }}
            />

            <div className="relative z-10 max-w-sm space-y-4 animate-fade-in flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-zinc-500 shadow-inner">
                <Code2 size={26} strokeWidth={1.5} className="text-zinc-400" />
              </div>

              <div className="space-y-1.5">
                <h3 className="text-[15px] font-semibold text-zinc-200">
                  No Files Currently Open
                </h3>
                <p className="text-[12px] text-zinc-500 leading-relaxed font-mono">
                  Select a file from the sidebar explorer or search with quick actions.
                </p>
              </div>

              <div className="pt-2 flex flex-col items-center gap-2 w-full">
                <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-400 bg-[#13141c] border border-white/[0.08] px-3.5 py-2 rounded-xl shadow-sm">
                  <FolderOpen size={14} className="text-[#00f2ff]" />
                  <span>Click any file in Explorer sidebar to open</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
