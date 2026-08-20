import React, { useState, useRef } from 'react';
import Editor, { Monaco } from '@monaco-editor/react';
import { FileNode, ChatMessage } from '../../types';
import { FileIcon } from '../common/FileTreeIcons';
import {
  X,
  Sparkles,
  Send,
  Copy,
  Check,
  ChevronRight,
  Play,
  Code2,
  FolderOpen,
} from 'lucide-react';

interface ExplorerCodeViewProps {
  selectedFile: FileNode | null;
  openFiles: FileNode[];
  projectName?: string;
  onSelectFile: (file: FileNode) => void;
  onCloseFileTab: (fileId: string) => void;
  onCloseAllTabs: () => void;
  onCodeChange: (fileId: string, newCode: string) => void;
  chatMessages: ChatMessage[];
  onSendMessage: (text: string) => void;
  onApplySnippet: (codeSnippet: string) => void;
  isCopilotOpen: boolean;
  onToggleCopilot: () => void;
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
  chatMessages,
  onSendMessage,
  onApplySnippet,
  isCopilotOpen,
  onToggleCopilot,
  isMinimapEnabled = false,
  isWordWrapEnabled = true,
  fontSize = '13px',
}) => {
  const [inputText, setInputText] = useState('');
  const [copiedSnippetId, setCopiedSnippetId] = useState<string | null>(null);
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

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText('');
  };

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedSnippetId(id);
    setTimeout(() => setCopiedSnippetId(null), 2000);
  };

  const hasOpenTabs = openFiles.length > 0 && selectedFile !== null;

  return (
    <div className="flex-1 flex overflow-hidden bg-[#0b0b0e] relative">
      {/* Central Editor Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#0b0b0e] relative">
        {/* Open File Tabs Header */}
        {openFiles.length > 0 ? (
          <div className="h-8 border-b border-white/[0.08] bg-[#101015] flex items-center justify-between px-1 overflow-x-auto select-none">
            <div className="flex items-center h-full overflow-x-auto min-w-0">
              {openFiles.map((f) => {
                const isTabActive = selectedFile?.id === f.id;
                return (
                  <div
                    key={f.id}
                    onClick={() => onSelectFile(f)}
                    className={`h-full flex items-center gap-2 px-3 text-[12px] font-mono border-r border-white/[0.06] cursor-pointer transition-colors shrink-0 group ${
                      isTabActive
                        ? 'bg-[#0b0b0e] text-zinc-100 font-medium'
                        : 'bg-[#121217] text-zinc-400 hover:text-zinc-200 hover:bg-[#16161d]'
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
                      className="opacity-0 group-hover:opacity-100 hover:text-rose-400 hover:bg-white/[0.1] rounded p-0.5 ml-0.5 transition-all cursor-pointer"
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
                className="px-2 py-0.5 text-[10px] font-mono text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.06] rounded transition-colors whitespace-nowrap mr-1 cursor-pointer shrink-0"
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
            <div className="h-6 border-b border-white/[0.06] bg-[#0d0d11] px-3 flex items-center justify-between text-[11px] font-mono text-zinc-400 select-none flex-shrink-0">
              <div className="flex items-center gap-1 truncate">
                <span className="text-zinc-500 font-medium">{projectName}</span>
                <ChevronRight size={11} className="text-zinc-600" />
                <span className="text-cyan-300 truncate font-medium">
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
                  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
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

      {/* AI Copilot Right Side Panel */}
      {isCopilotOpen && (
        <aside className="w-80 md:w-88 border-l border-white/[0.08] bg-[#101015] flex flex-col flex-shrink-0 select-none z-20 font-sans shadow-2xl">
          {/* Section Header */}
          <div className="h-8 border-b border-white/[0.08] flex items-center justify-between px-3 text-[11px] font-bold tracking-[0.06em] uppercase text-zinc-300 bg-[#0d0d11]">
            <div className="flex items-center gap-1.5">
              <Sparkles size={13} className="text-[#00f2ff]" strokeWidth={2} />
              <span>STARTEND COPILOT</span>
            </div>
            <button
              onClick={onToggleCopilot}
              className="w-5 h-5 flex items-center justify-center hover:text-white text-zinc-400 rounded hover:bg-white/[0.08] cursor-pointer transition-colors"
              title="Close Copilot"
            >
              <X size={12} strokeWidth={2} />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {chatMessages.map((msg) => {
              const isAi = msg.sender === 'assistant';
              return (
                <div
                  key={msg.id}
                  className={`p-3 rounded-xl border leading-5 animate-fade-in shadow-md ${
                    isAi
                      ? 'bg-[#14141b] border-white/[0.08] text-zinc-200'
                      : 'bg-cyan-950/30 border-cyan-400/20 text-white ml-4'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-1.5">
                      {isAi && <span className="w-1.5 h-1.5 rounded-full bg-[#00f2ff] animate-pulse" />}
                      <span
                        className={`text-[10px] font-bold tracking-wider uppercase font-mono ${
                          isAi ? 'text-[#00f2ff]' : 'text-zinc-400'
                        }`}
                      >
                        {isAi ? msg.senderName || 'STARTEND AI' : 'YOU'}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500">{msg.timestamp}</span>
                  </div>

                  <p className="text-[12px] leading-relaxed whitespace-pre-wrap font-normal text-zinc-300">
                    {msg.text}
                  </p>

                  {msg.codeSnippet && (
                    <div className="mt-2 bg-[#09090c] border border-white/[0.08] rounded-lg overflow-hidden font-mono text-[11px]">
                      <div className="flex items-center justify-between px-2.5 py-1 bg-white/[0.03] border-b border-white/[0.06] text-zinc-400 text-[10px]">
                        <span>{msg.codeSnippet.language}</span>
                        <button
                          onClick={() => handleCopyCode(msg.id, msg.codeSnippet!.code)}
                          className="hover:text-cyan-300 flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          {copiedSnippetId === msg.id ? (
                            <Check size={11} className="text-emerald-400" />
                          ) : (
                            <Copy size={11} />
                          )}
                          <span>{copiedSnippetId === msg.id ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                      <pre className="p-2.5 text-purple-300 overflow-x-auto leading-relaxed">
                        {msg.codeSnippet.code}
                      </pre>
                    </div>
                  )}

                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-2 flex gap-2">
                      {msg.actions.map((act) => (
                        <button
                          key={act.actionId}
                          onClick={() => {
                            if (msg.codeSnippet) {
                              onApplySnippet(msg.codeSnippet.code);
                            }
                          }}
                          className="h-6 px-2.5 bg-cyan-400 hover:bg-cyan-300 text-cyan-950 rounded-md text-[11px] font-semibold transition-all cursor-pointer shadow-sm hover:shadow-[0_0_10px_rgba(0,242,255,0.3)] flex items-center gap-1"
                        >
                          <Play size={10} fill="currentColor" />
                          <span>{act.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Input Area */}
          <form
            onSubmit={handleSend}
            className="p-2.5 border-t border-white/[0.08] bg-[#0d0d11] flex gap-2 items-center"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask Copilot to refactor, debug, or write code..."
              className="flex-1 h-8 bg-[#14141c] border border-white/[0.1] focus:border-[#00f2ff] text-[12px] text-zinc-200 px-2.5 rounded-lg outline-none placeholder-zinc-500 shadow-inner transition-colors"
            />
            <button
              type="submit"
              className="h-8 w-8 bg-[#00f2ff] text-[#042f2e] rounded-lg hover:bg-cyan-300 transition-all cursor-pointer flex items-center justify-center font-bold shadow-[0_0_10px_rgba(0,242,255,0.2)]"
              title="Send prompt"
            >
              <Send size={13} />
            </button>
          </form>
        </aside>
      )}
    </div>
  );
};
