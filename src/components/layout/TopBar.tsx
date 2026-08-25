import React from 'react';
import { Sparkles, Layers, History } from 'lucide-react';

interface TopBarProps {
  projectName: string;
  activeDocumentPath?: string;
  onReturnToOrigin: () => void;
  onToggleCopilot: () => void;
  isCopilotOpen: boolean;
  onOpenVersionHistory?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  projectName,
  activeDocumentPath,
  onReturnToOrigin,
  onToggleCopilot,
  isCopilotOpen,
  onOpenVersionHistory,
}) => {
  return (
    <header className="h-10 border-b border-white/[0.08] bg-[#0c0c10] flex items-center justify-between px-3 md:px-4 flex-shrink-0 z-30 select-none font-sans">
      {/* Zone 1: Brand Title */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <button
          onClick={onReturnToOrigin}
          title="Return to Startend Welcome Screen"
          className="flex items-center gap-2 group cursor-pointer focus:outline-none transition-transform active:scale-95"
        >
          <div className="w-5 h-5 rounded-md bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center group-hover:border-cyan-400/60 group-hover:bg-cyan-400/20 transition-all shadow-[0_0_8px_rgba(0,242,255,0.15)]">
            <Layers size={12} className="text-[#00f2ff]" strokeWidth={2.2} />
          </div>
          <span className="text-[13px] font-bold text-white tracking-[-0.02em] whitespace-nowrap group-hover:text-[#00f2ff] transition-colors">
            Startend
          </span>
        </button>
      </div>

      {/* Zone 2: Project / Workspace Breadcrumb */}
      <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] text-zinc-400">
        <span className="text-zinc-500">{projectName}</span>
        {activeDocumentPath && (
          <>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-300 font-medium truncate max-w-[240px]">
              {activeDocumentPath}
            </span>
          </>
        )}
      </div>

      {/* Zone 3: Primary Actions */}
      <div className="flex items-center gap-2 flex-shrink-0 font-sans text-[13px]">
        {onOpenVersionHistory && (
          <button
            onClick={onOpenVersionHistory}
            className="h-7 px-2.5 rounded-lg bg-[#14141c] hover:bg-[#1a1a24] text-zinc-300 border border-white/[0.08] flex items-center gap-1.5 cursor-pointer transition-colors font-medium text-[12px]"
            title="Snapshots & History"
          >
            <History size={12} className="text-zinc-400" />
            <span className="hidden md:inline">History</span>
          </button>
        )}

        <button
          onClick={onToggleCopilot}
          className={`h-7 flex items-center gap-1.5 px-3 rounded-lg text-[13px] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 font-sans ${
            isCopilotOpen
              ? 'bg-[#00f2ff] text-[#042f2e] font-semibold shadow-[0_0_12px_rgba(0,242,255,0.25)] border border-[#00f2ff]'
              : 'bg-[#15151c] hover:bg-[#1d1d26] text-zinc-200 font-medium border border-white/[0.1] hover:border-white/[0.2] shadow-sm'
          }`}
          title="Toggle Startend AI Copilot"
        >
          <Sparkles
            size={13}
            strokeWidth={2}
            className={isCopilotOpen ? 'text-[#042f2e]' : 'text-zinc-400'}
          />
          <span>Copilot</span>
        </button>
      </div>
    </header>
  );
};
