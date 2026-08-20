import React from 'react';
import { Sparkles, Layers } from 'lucide-react';

interface TopBarProps {
  onReturnToOrigin: () => void;
  onToggleCopilot: () => void;
  isCopilotOpen: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({
  onReturnToOrigin,
  onToggleCopilot,
  isCopilotOpen,
}) => {
  return (
    <header className="h-11 border-b border-white/[0.08] bg-[#0c0c10]/95 backdrop-blur-md flex items-center justify-between px-3 md:px-4 flex-shrink-0 z-30 select-none shadow-sm">
      {/* 1. Brand Logo */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <button
          onClick={onReturnToOrigin}
          title="Return to Startend Welcome Screen"
          className="flex items-center gap-2 group cursor-pointer focus:outline-none transition-transform active:scale-95"
        >
          <div className="w-6 h-6 rounded-lg bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center group-hover:border-cyan-400/60 group-hover:bg-cyan-400/20 transition-all shadow-[0_0_8px_rgba(0,242,255,0.15)]">
            <Layers size={13} className="text-[#00f2ff]" strokeWidth={2.2} />
          </div>
          <span className="text-[13px] font-bold text-white tracking-[-0.02em] whitespace-nowrap group-hover:text-[#00f2ff] transition-colors">
            Startend
          </span>
        </button>
      </div>

      {/* 2. Action Zone - Copilot */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <button
          onClick={onToggleCopilot}
          className={`h-7 flex items-center gap-1.5 px-3 rounded-lg text-[12px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
            isCopilotOpen
              ? 'bg-[#00f2ff] text-[#042f2e] font-bold shadow-[0_0_12px_rgba(0,242,255,0.3)] border border-[#00f2ff]'
              : 'bg-[#15151c] hover:bg-[#1d1d26] text-cyan-300 border border-cyan-400/30 hover:border-cyan-400/60 shadow-sm'
          }`}
          title="Toggle Startend AI Copilot"
        >
          <Sparkles
            size={13}
            strokeWidth={2}
            className={isCopilotOpen ? 'text-[#042f2e]' : 'text-[#00f2ff] animate-pulse'}
          />
          <span>Copilot</span>
        </button>
      </div>
    </header>
  );
};
