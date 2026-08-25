import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  X,
  Send,
  Copy,
  Check,
  Play,
  RotateCcw,
  Bot,
  Zap,
  Code2,
  FileText,
  Lightbulb,
  CheckCircle2,
  ChevronRight,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { ChatMessage, StageId, PipelineStage, FileNode } from '../../types';

interface AICopilotSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  onApplySnippet?: (code: string) => void;
  activeStage?: PipelineStage | null;
  activeStageId?: StageId;
  selectedFile?: FileNode | null;
  projectName?: string;
  onSelectStage?: (stageId: StageId) => void;
  onApproveStage?: (stageId: StageId) => void;
  width?: number;
  onResizeStart?: (e: React.MouseEvent) => void;
}

export const AICopilotSidebar: React.FC<AICopilotSidebarProps> = ({
  isOpen,
  onClose,
  messages,
  onSendMessage,
  onApplySnippet,
  activeStage,
  activeStageId,
  selectedFile,
  projectName = 'Workspace',
  onSelectStage,
  onApproveStage,
  width = 360,
  onResizeStart,
}) => {
  const [inputText, setInputText] = useState('');
  const [copiedSnippetId, setCopiedSnippetId] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText.trim());
    setInputText('');
  };

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedSnippetId(id);
    setTimeout(() => setCopiedSnippetId(null), 2000);
  };

  const handleQuickPrompt = (prompt: string) => {
    onSendMessage(prompt);
  };

  // Quick suggestions based on context
  const getContextSuggestions = () => {
    if (selectedFile) {
      return [
        `Explain logic in ${selectedFile.name}`,
        `Refactor ${selectedFile.name} for performance`,
        `Generate TypeScript unit tests for this component`,
        `Add error handling and edge cases`,
      ];
    }
    if (activeStage) {
      if (activeStage.id === 'research') {
        return [
          'Explain technical constraints & dependencies',
          'Evaluate alternative library choices',
          'Check compatibility with React 19',
        ];
      }
      if (activeStage.id === 'planning') {
        return [
          'Verify requirement traceability to components',
          'Explain ADR-01 (Sequential DAG)',
          'Add a new requirement R-06 for user telemetry',
        ];
      }
      if (activeStage.id === 'ui-design') {
        return [
          'Review color token contrast compliance (WCAG AAA)',
          'Inspect typography hierarchy tokens',
          'Suggest motion & micro-interaction specs',
        ];
      }
      if (activeStage.id === 'frontend') {
        return [
          'Explain component tree architecture',
          'Generate a new modal component',
          'Review state management performance',
        ];
      }
    }
    return [
      'Explain current development stage',
      'Generate a reusable UI component',
      'Audit requirements and architecture',
    ];
  };

  const suggestions = getContextSuggestions();
  const currentWidth = isExpanded ? Math.max(width, 520) : width;

  return (
    <aside
      style={{ width: `${currentWidth}px` }}
      className="border-l border-white/[0.08] bg-[#0e0e13] flex flex-col flex-shrink-0 select-none z-30 font-sans shadow-2xl relative group"
    >
      {/* Resizable Left Drag Handle */}
      {onResizeStart && (
        <div
          onMouseDown={onResizeStart}
          className="absolute top-0 left-0 w-1.5 h-full cursor-col-resize hover:bg-[#00f2ff] opacity-0 hover:opacity-100 group-hover:opacity-60 transition-all z-40"
          title="Drag to resize AI Copilot"
        />
      )}

      {/* Top Header */}
      <div className="h-10 border-b border-white/[0.08] flex items-center justify-between px-3.5 bg-[#0b0b0f] shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-md bg-[#00f2ff]/10 border border-[#00f2ff]/30 flex items-center justify-center">
            <Sparkles size={12} className="text-[#00f2ff]" />
          </div>
          <span className="font-sans text-[13px] font-semibold text-white tracking-[-0.01em]">
            Startend Copilot
          </span>
          <span className="font-sans text-[10px] font-medium px-2 py-0.5 rounded-full bg-white/[0.06] text-zinc-300 border border-white/[0.08]">
            Gemini 2.5 Pro
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-6 h-6 flex items-center justify-center text-zinc-400 hover:text-white rounded hover:bg-white/[0.06] cursor-pointer transition-colors"
            title={isExpanded ? 'Collapse panel width' : 'Expand panel width'}
          >
            {isExpanded ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
          </button>
          <button
            onClick={onClose}
            className="w-6 h-6 flex items-center justify-center text-zinc-400 hover:text-white rounded hover:bg-white/[0.06] cursor-pointer transition-colors"
            title="Close Copilot"
          >
            <X size={13} strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Active Context Banner */}
      <div className="px-3.5 py-2 bg-[#121218] border-b border-white/[0.06] flex items-center justify-between text-[11px] font-sans text-zinc-400">
        <div className="flex items-center gap-1.5 truncate">
          <span className="text-zinc-500 font-medium">Context:</span>
          {selectedFile ? (
            <span className="text-cyan-300 font-mono flex items-center gap-1 truncate font-medium">
              <Code2 size={11} className="shrink-0" />
              {selectedFile.path}
            </span>
          ) : activeStage ? (
            <span className="text-zinc-200 flex items-center gap-1 truncate font-medium">
              <FileText size={11} className="shrink-0 text-zinc-400" />
              Stage {activeStage.order}: {activeStage.name} (v{activeStage.currentVersion})
            </span>
          ) : (
            <span className="text-zinc-300 truncate">{projectName}</span>
          )}
        </div>

        {activeStage && activeStage.approvalStatus === 'APPROVED' && (
          <span className="text-emerald-400 font-medium text-[10px] flex items-center gap-0.5 shrink-0">
            <CheckCircle2 size={10} /> Verified
          </span>
        )}
      </div>

      {/* Chat Messages Body */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5 bg-[#0b0b0e]">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-4 py-8 text-zinc-400 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-300">
              <Bot size={20} />
            </div>
            <div className="space-y-1">
              <h4 className="font-sans text-[14px] font-semibold text-white">How can I help?</h4>
              <p className="font-sans text-[12px] text-zinc-500 leading-relaxed max-w-[220px]">
                Ask questions about the specifications, generate code, or refactor components.
              </p>
            </div>
          </div>
        ) : (
          messages.map((msg) => {
            const isAi = msg.sender === 'assistant';
            return (
              <div
                key={msg.id}
                className={`p-3.5 rounded-xl border leading-relaxed animate-fade-in shadow-sm ${
                  isAi
                    ? 'bg-[#121219] border-white/[0.08] text-zinc-200'
                    : 'bg-[#181822] border-white/[0.12] text-white ml-5'
                }`}
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    {isAi ? (
                      <>
                        <Sparkles size={12} className="text-[#00f2ff]" />
                        <span className="font-sans text-[11px] font-semibold text-zinc-200 tracking-wide">
                          {msg.senderName || 'STARTEND COPILOT'}
                        </span>
                      </>
                    ) : (
                      <span className="font-sans text-[11px] font-semibold text-zinc-400 tracking-wide">
                        YOU
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500">{msg.timestamp}</span>
                </div>

                {/* Message Body */}
                <p className="font-sans text-[13px] leading-[1.6] whitespace-pre-wrap text-zinc-200">
                  {msg.text}
                </p>

                {/* Code Snippet Card if present */}
                {msg.codeSnippet && (
                  <div className="mt-3 bg-[#08080b] border border-white/[0.1] rounded-lg overflow-hidden font-mono text-[12px] shadow-inner">
                    <div className="flex items-center justify-between px-3 py-1.5 bg-white/[0.03] border-b border-white/[0.06] text-zinc-400 text-[11px]">
                      <span className="font-mono font-medium text-zinc-300">
                        {msg.codeSnippet.language}
                      </span>
                      <button
                        onClick={() => handleCopyCode(msg.id, msg.codeSnippet!.code)}
                        className="hover:text-zinc-200 text-zinc-400 flex items-center gap-1 cursor-pointer transition-colors font-sans text-[11px]"
                      >
                        {copiedSnippetId === msg.id ? (
                          <Check size={11} className="text-emerald-400" />
                        ) : (
                          <Copy size={11} />
                        )}
                        <span>{copiedSnippetId === msg.id ? 'Copied' : 'Copy Code'}</span>
                      </button>
                    </div>
                    <pre className="p-3 text-zinc-200 overflow-x-auto leading-relaxed font-mono text-[12px]">
                      {msg.codeSnippet.code}
                    </pre>
                  </div>
                )}

                {/* Actions / Interactive Buttons */}
                {msg.actions && msg.actions.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2 pt-1 border-t border-white/[0.04]">
                    {msg.actions.map((act) => (
                      <button
                        key={act.actionId}
                        onClick={() => {
                          if (act.actionId === 'apply-code' && msg.codeSnippet && onApplySnippet) {
                            onApplySnippet(msg.codeSnippet.code);
                          } else if (act.actionId === 'approve-stage' && activeStageId && onApproveStage) {
                            onApproveStage(activeStageId);
                          } else if (act.actionId === 'goto-stage' && onSelectStage) {
                            onSelectStage('frontend');
                          }
                        }}
                        className="h-7 px-3 bg-cyan-400 hover:bg-cyan-300 text-cyan-950 rounded-lg font-sans text-[12px] font-semibold transition-all cursor-pointer shadow-sm hover:shadow-[0_0_10px_rgba(0,242,255,0.3)] flex items-center gap-1.5"
                      >
                        <Play size={10} fill="currentColor" />
                        <span>{act.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Contextual Quick Suggestions */}
      <div className="px-3 py-2 bg-[#0c0c10] border-t border-white/[0.06] overflow-x-auto select-none shrink-0">
        <div className="flex items-center gap-1.5 pb-1">
          <Lightbulb size={11} className="text-amber-400 shrink-0" />
          <span className="font-sans text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">
            Quick Prompts
          </span>
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {suggestions.map((s, idx) => (
            <button
              key={idx}
              onClick={() => handleQuickPrompt(s)}
              className="px-2.5 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white border border-white/[0.08] hover:border-cyan-400/40 text-[11px] font-sans whitespace-nowrap transition-colors cursor-pointer shrink-0"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Input Composer Form */}
      <form
        onSubmit={handleSend}
        className="p-3 border-t border-white/[0.08] bg-[#0a0a0e] flex gap-2 items-center shrink-0"
      >
        <input
          ref={inputRef}
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={
            selectedFile
              ? `Ask Copilot about ${selectedFile.name}...`
              : activeStage
              ? `Ask Copilot about Stage ${activeStage.order}: ${activeStage.name}...`
              : 'Ask Copilot anything...'
          }
          className="flex-1 h-9 bg-[#13131a] border border-white/[0.1] focus:border-[#00f2ff] font-sans text-[13px] text-zinc-200 px-3 rounded-lg outline-none placeholder-zinc-500 shadow-inner transition-colors"
        />
        <button
          type="submit"
          disabled={!inputText.trim()}
          className="h-9 px-3.5 bg-[#00f2ff] hover:bg-cyan-300 disabled:opacity-40 disabled:hover:bg-[#00f2ff] text-[#042f2e] rounded-lg transition-all cursor-pointer flex items-center justify-center font-bold shadow-[0_0_10px_rgba(0,242,255,0.2)] shrink-0"
          title="Send prompt to Startend Copilot"
        >
          <Send size={13} />
        </button>
      </form>
    </aside>
  );
};
