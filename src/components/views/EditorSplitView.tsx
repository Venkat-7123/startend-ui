import React, { useState } from 'react';
import Editor, { Monaco } from '@monaco-editor/react';
import { ChatMessage } from '../../types';
import {
  Brush,
  Code2,
  Sparkles,
  Send,
  Copy,
  Check,
  Play,
  Layers,
  Image as ImageIcon,
  CheckCircle2,
} from 'lucide-react';

interface EditorSplitViewProps {
  chatMessages: ChatMessage[];
  onSendMessage: (text: string) => void;
  isCopilotOpen?: boolean;
  onToggleCopilot?: () => void;
  isMinimapEnabled?: boolean;
  isWordWrapEnabled?: boolean;
  fontSize?: string;
  onSwitchToExplorer?: () => void;
}

export const EditorSplitView: React.FC<EditorSplitViewProps> = ({
  chatMessages,
  onSendMessage,
  isCopilotOpen = true,
  onToggleCopilot,
  isMinimapEnabled = false,
  isWordWrapEnabled = true,
  fontSize = '13px',
  onSwitchToExplorer,
}) => {
  const [inputText, setInputText] = useState('');
  const [activeTab, setActiveTab] = useState<'wireframe' | 'live'>('wireframe');
  const [selectedElement, setSelectedElement] = useState<string | null>('image-card');

  // Wireframe state model synced with code
  const [cardTitle] = useState('Dashboard Card');
  const [hasActionBtn] = useState(true);
  const [actionBtnText, setActionBtnText] = useState('Explore Metrics');
  const [gridCols, setGridCols] = useState<'3' | '2' | '4'>('3');

  // Code buffer that reflects current state
  const [dashboardCode, setDashboardCode] = useState(`import React, { useState } from 'react';

export default function DashboardCard() {
  const [activeMetric, setActiveMetric] = useState('revenue');

  return (
    <div className="p-5 rounded-2xl bg-[#111116] border border-white/[0.08] shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[15px] font-semibold text-white">Live Performance</h3>
        <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 text-[10px] font-mono border border-cyan-400/20">
          ● ONLINE
        </span>
      </div>

      <div className="grid grid-cols-${gridCols} gap-3 mb-4">
        <div className="col-span-2 h-28 bg-[#181820] border border-white/[0.06] rounded-xl flex items-center justify-center">
          <span className="text-zinc-500 text-xs font-mono">Chart Render Area</span>
        </div>
        <div className="col-span-1 space-y-2">
          <button className="w-full h-8 bg-[#00f2ff] hover:bg-cyan-300 text-[#042f2e] font-semibold text-xs rounded-lg transition-all">
            ${actionBtnText}
          </button>
          <div className="h-8 bg-white/[0.04] rounded-lg border border-white/[0.06]" />
        </div>
      </div>
    </div>
  );
}`);

  const numericFontSize = parseInt(fontSize.replace('px', ''), 10) || 13;

  const handleEditorWillMount = (monaco: Monaco) => {
    monaco.editor.defineTheme('startend-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '71717a', fontStyle: 'italic' },
        { token: 'keyword', foreground: '00f2ff', fontStyle: 'bold' },
        { token: 'identifier', foreground: 'f4f4f6' },
        { token: 'string', foreground: '67e8f9' },
        { token: 'number', foreground: 'c084fc' },
        { token: 'type', foreground: 'c084fc' },
        { token: 'delimiter', foreground: 'a1a1aa' },
        { token: 'tag', foreground: '00f2ff' },
        { token: 'attribute.name', foreground: 'c084fc' },
        { token: 'attribute.value', foreground: '67e8f9' },
      ],
      colors: {
        'editor.background': '#09090c',
        'editor.foreground': '#f4f4f6',
        'editor.lineHighlightBackground': '#14141a',
        'editorLineNumber.foreground': '#52525b',
        'editorLineNumber.activeForeground': '#00f2ff',
        'editorCursor.foreground': '#00f2ff',
        'editorWhitespace.foreground': '#272730',
        'editorIndentGuide.background': '#1c1c24',
        'editorIndentGuide.activeBackground': '#383844',
        'editor.selectionBackground': '#00f2ff33',
        'editor.inactiveSelectionBackground': '#00f2ff15',
      },
    });
  };

  const updateCode = (cols: string, btnText: string, hasBtn: boolean) => {
    setDashboardCode(`import React, { useState } from 'react';

export default function DashboardCard() {
  const [activeMetric, setActiveMetric] = useState('revenue');

  return (
    <div className="p-5 rounded-2xl bg-[#111116] border border-white/[0.08] shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[15px] font-semibold text-white">Live Performance</h3>
        <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 text-[10px] font-mono border border-cyan-400/20">
          ● ONLINE
        </span>
      </div>

      <div className="grid grid-cols-${cols} gap-3 mb-4">
        <div className="col-span-2 h-28 bg-[#181820] border border-white/[0.06] rounded-xl flex items-center justify-center">
          <span className="text-zinc-500 text-xs font-mono">Chart Render Area</span>
        </div>
        <div className="col-span-1 space-y-2">
          ${hasBtn ? `<button className="w-full h-8 bg-[#00f2ff] hover:bg-cyan-300 text-[#042f2e] font-semibold text-xs rounded-lg transition-all">${btnText}</button>` : ''}
          <div className="h-8 bg-white/[0.04] rounded-lg border border-white/[0.06]" />
        </div>
      </div>
    </div>
  );
}`);
  };

  const handleSendPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    const prompt = inputText.trim();
    onSendMessage(prompt);
    setInputText('');

    setTimeout(() => {
      if (prompt.toLowerCase().includes('4') || prompt.toLowerCase().includes('column')) {
        setGridCols('4');
        updateCode('4', actionBtnText, hasActionBtn);
      } else if (prompt.toLowerCase().includes('metric') || prompt.toLowerCase().includes('stat')) {
        setActionBtnText('Deploy App');
        updateCode(gridCols, 'Deploy App', true);
      } else {
        setActionBtnText('Update Goals');
        updateCode(gridCols, 'Update Goals', true);
      }
    }, 600);
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row overflow-hidden bg-[#09090c] font-sans">
      {/* 1. Left Pane: UI Design Agent */}
      <section className="flex-1 flex flex-col border-b md:border-b-0 md:border-r border-white/[0.08] bg-[#09090c] min-w-0">
        {/* Pane Header */}
        <div className="h-8 border-b border-white/[0.08] bg-[#0f0f14] px-3 flex items-center justify-between flex-shrink-0 select-none">
          <div className="flex items-center gap-1.5 text-[12px] font-mono text-zinc-200">
            <Brush size={13} className="text-[#00f2ff]" strokeWidth={2} />
            <span className="font-semibold">UI Design Agent</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-5 px-2 rounded bg-cyan-400/10 text-cyan-300 text-[10px] font-semibold font-mono border border-cyan-400/20 flex items-center gap-1.5 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00f2ff] animate-pulse" />
              <span>AST SYNC ACTIVE</span>
            </span>
            {onSwitchToExplorer && (
              <button
                onClick={onSwitchToExplorer}
                className="h-6 px-2 rounded-md bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white text-[11px] font-medium border border-white/[0.08] flex items-center gap-1 cursor-pointer transition-colors"
                title="Return to Main Code View"
              >
                <Code2 size={12} strokeWidth={2} />
                <span>Code View</span>
              </button>
            )}
          </div>
        </div>

        {/* Design Controls Sub-Bar */}
        <div className="h-7 border-b border-white/[0.06] bg-[#0c0c10] px-3 flex items-center justify-between text-[11px] text-zinc-400 select-none">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('wireframe')}
              className={`px-2.5 py-0.5 rounded-md text-[11px] font-medium transition-all cursor-pointer ${
                activeTab === 'wireframe'
                  ? 'bg-white/[0.08] text-cyan-300 font-semibold border border-white/[0.08]'
                  : 'hover:text-zinc-200'
              }`}
            >
              Wireframe AST
            </button>
            <button
              onClick={() => setActiveTab('live')}
              className={`px-2.5 py-0.5 rounded-md text-[11px] font-medium transition-all cursor-pointer ${
                activeTab === 'live'
                  ? 'bg-white/[0.08] text-cyan-300 font-semibold border border-white/[0.08]'
                  : 'hover:text-zinc-200'
              }`}
            >
              Live Render
            </button>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500">
            <span>Grid: {gridCols}-cols</span>
            <span className="text-zinc-700">|</span>
            <span>Zoom: 100%</span>
          </div>
        </div>

        {/* Wireframe Canvas Area */}
        <div className="flex-1 overflow-auto p-4 md:p-8 flex items-center justify-center relative canvas-grid">
          {activeTab === 'wireframe' ? (
            <div className="w-full max-w-md border border-white/[0.1] rounded-2xl bg-[#111116]/95 backdrop-blur-xl p-5 shadow-2xl space-y-4 select-none animate-scale-up">
              <div className="flex items-center justify-between">
                <div className="w-24 h-2.5 bg-white/[0.08] rounded-full" />
                <span className="text-[10px] font-mono text-cyan-400 uppercase font-semibold">
                  Component Graph
                </span>
              </div>

              <div className="border border-white/[0.08] rounded-xl p-3.5 bg-[#09090c] space-y-3 shadow-inner">
                <div className={`grid grid-cols-${gridCols === '4' ? '4' : '3'} gap-3`}>
                  {/* Left Column */}
                  <div
                    onClick={() => setSelectedElement('image-card')}
                    className={`col-span-2 space-y-3 cursor-pointer rounded-xl p-2 transition-all ${
                      selectedElement === 'image-card'
                        ? 'ring-1 ring-cyan-400 bg-cyan-400/[0.04] shadow-[0_0_12px_rgba(0,242,255,0.1)]'
                        : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="h-28 bg-[#15151c] border border-white/[0.08] rounded-lg flex items-center justify-center relative group">
                      <ImageIcon
                        size={24}
                        className="text-zinc-500 group-hover:text-cyan-400 transition-colors"
                      />
                    </div>

                    <div className="h-2 w-3/4 bg-white/[0.08] rounded-full" />
                    <div className="h-2 w-1/2 bg-white/[0.08] rounded-full" />
                  </div>

                  {/* Right Column */}
                  <div
                    onClick={() => setSelectedElement('action-col')}
                    className={`col-span-1 space-y-2 cursor-pointer rounded-xl p-2 transition-all ${
                      selectedElement === 'action-col'
                        ? 'ring-1 ring-purple-400 bg-purple-400/[0.04] shadow-[0_0_12px_rgba(192,132,252,0.1)]'
                        : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        const nextText =
                          actionBtnText === 'Explore Metrics' ? 'Submit Action' : 'Explore Metrics';
                        setActionBtnText(nextText);
                        updateCode(gridCols, nextText, hasActionBtn);
                      }}
                      className="w-full h-8 bg-cyan-400 hover:bg-cyan-300 text-cyan-950 text-[12px] font-bold rounded-lg flex items-center justify-center transition-all cursor-pointer shadow-sm"
                    >
                      {actionBtnText}
                    </button>

                    <div className="h-8 bg-white/[0.03] border border-white/[0.06] rounded-lg" />
                    <div className="h-8 bg-white/[0.03] border border-white/[0.06] rounded-lg" />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 pt-1">
                <span>Layout AST &bull; {gridCols} cols</span>
                <span className="text-[#00f2ff] flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00f2ff]" />
                  Live Synchronized
                </span>
              </div>
            </div>
          ) : (
            <div className="w-full max-w-md border border-white/[0.1] rounded-2xl bg-[#111116] p-6 shadow-2xl space-y-4 animate-scale-up">
              <div className="flex items-center justify-between">
                <h3 className="text-[15px] font-semibold text-white">{cardTitle}</h3>
                <span className="h-5 px-2 flex items-center text-[10px] font-bold font-mono bg-cyan-400/10 text-cyan-300 border border-cyan-400/20 rounded-full">
                  LIVE COMPONENT
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2 space-y-3">
                  <div className="h-28 bg-[#181822] border border-white/[0.08] rounded-xl flex flex-col items-center justify-center text-zinc-400 p-3 text-center">
                    <Layers size={24} className="text-cyan-400 mb-1" />
                    <span className="text-[11px] font-mono text-zinc-300">
                      Revenue Analytics Area
                    </span>
                  </div>
                  <div className="h-2 w-3/4 bg-white/[0.08] rounded-full" />
                  <div className="h-2 w-1/2 bg-white/[0.08] rounded-full" />
                </div>
                <div className="col-span-1 space-y-2">
                  <button className="w-full h-8 bg-cyan-400 hover:bg-cyan-300 text-cyan-950 text-[12px] font-bold rounded-lg shadow-md transition-all cursor-pointer">
                    {actionBtnText}
                  </button>
                  <button className="w-full h-8 bg-white/[0.05] hover:bg-white/[0.08] text-zinc-200 text-[12px] font-medium rounded-lg border border-white/[0.08] transition-all cursor-pointer">
                    Secondary
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2. Middle Pane: Synced Monaco Code Editor */}
      <section className="flex-1 flex flex-col border-b md:border-b-0 md:border-r border-white/[0.08] bg-[#09090c] min-w-0">
        <div className="h-8 border-b border-white/[0.08] bg-[#0f0f14] px-3 flex items-center justify-between select-none">
          <div className="flex items-center gap-1.5 text-[12px] font-mono text-zinc-300">
            <Code2 size={13} className="text-purple-400" strokeWidth={2} />
            <span>DashboardCard.tsx</span>
          </div>
          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-white/[0.05] text-zinc-400">
            AST Reactive
          </span>
        </div>

        <div className="flex-1 w-full relative">
          <Editor
            height="100%"
            language="typescript"
            value={dashboardCode}
            theme="startend-dark"
            beforeMount={handleEditorWillMount}
            onChange={(val) => {
              if (val) setDashboardCode(val);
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
      </section>

      {/* 3. Right Pane: Chat / Directives */}
      <aside className="w-full md:w-80 border-t md:border-t-0 bg-[#101015] flex flex-col flex-shrink-0 select-none z-10 shadow-xl">
        <div className="h-8 border-b border-white/[0.08] flex items-center justify-between px-3 text-[11px] font-bold tracking-[0.06em] uppercase text-zinc-300 bg-[#0d0d11]">
          <div className="flex items-center gap-1.5">
            <Sparkles size={13} className="text-[#00f2ff]" strokeWidth={2} />
            <span>AST Directives</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          {chatMessages.map((msg) => {
            const isAi = msg.sender === 'assistant';
            return (
              <div
                key={msg.id}
                className={`p-3 rounded-xl border leading-5 animate-fade-in shadow-md ${
                  isAi
                    ? 'bg-[#14141b] border-white/[0.08] text-zinc-200'
                    : 'bg-cyan-950/30 border-cyan-400/20 text-white ml-3'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className={`text-[10px] font-bold tracking-wider uppercase font-mono ${
                      isAi ? 'text-[#00f2ff]' : 'text-zinc-400'
                    }`}
                  >
                    {isAi ? msg.senderName || 'STARTEND AI' : 'YOU'}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-500">{msg.timestamp}</span>
                </div>
                <p className="text-[12px] leading-relaxed text-zinc-300">{msg.text}</p>
              </div>
            );
          })}
        </div>

        <form onSubmit={handleSendPrompt} className="p-2.5 border-t border-white/[0.08] bg-[#0d0d11] flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="e.g. Change layout to 4 columns..."
            className="flex-1 h-8 bg-[#14141c] border border-white/[0.1] focus:border-[#00f2ff] text-[12px] text-zinc-200 px-2.5 rounded-lg outline-none placeholder-zinc-500 shadow-inner"
          />
          <button
            type="submit"
            className="h-8 w-8 bg-[#00f2ff] text-[#042f2e] rounded-lg hover:bg-cyan-300 transition-all cursor-pointer flex items-center justify-center font-bold"
          >
            <Send size={13} />
          </button>
        </form>
      </aside>
    </div>
  );
};
