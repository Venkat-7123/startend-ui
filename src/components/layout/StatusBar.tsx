import React from 'react';
import {
  Terminal,
  GitBranch,
  AlertCircle,
  AlertTriangle,
  Check,
  Radio,
} from 'lucide-react';

interface StatusBarProps {
  currentPath?: string;
  errorCount?: number;
  warningCount?: number;
  onOpenTerminal?: () => void;
  branchName?: string;
  onOpenBranchSwitcher?: () => void;
  onFormatCode?: () => void;
  onOpenProblems?: () => void;
}

export const StatusBar: React.FC<StatusBarProps> = ({
  currentPath = 'src/App.tsx',
  errorCount = 0,
  warningCount = 0,
  onOpenTerminal,
  branchName = 'main',
  onOpenBranchSwitcher,
  onFormatCode,
  onOpenProblems,
}) => {
  return (
    <footer className="h-6 border-t border-white/[0.08] bg-[#09090c] flex items-center justify-between px-3 flex-shrink-0 z-20 text-[11px] font-mono text-zinc-400 select-none shadow-sm">
      {/* Left items */}
      <div className="flex items-center gap-3 sm:gap-4 overflow-x-auto">
        {/* Status indicator */}
        <button
          onClick={onOpenTerminal}
          className="flex items-center gap-1.5 hover:text-cyan-300 cursor-pointer transition-colors shrink-0 group"
          title="Vite Dev Server Status"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.9)] animate-pulse" />
          <span className="font-semibold text-zinc-300 group-hover:text-cyan-300">Ready</span>
        </button>

        {/* Server Connection */}
        <button
          onClick={onOpenTerminal}
          className="hidden sm:flex items-center gap-1.5 hover:text-cyan-300 cursor-pointer transition-colors shrink-0 text-zinc-400"
          title="Vite Dev Server (Port 3000)"
        >
          <Terminal size={12} className="text-[#00f2ff]" strokeWidth={2} />
          <span>localhost:3000</span>
        </button>

        {/* File breadcrumb */}
        {currentPath && (
          <div className="hidden lg:flex items-center gap-1 text-zinc-500 truncate max-w-[240px] text-[11px]">
            <span className="text-zinc-600">/</span>
            <span className="truncate text-zinc-400">{currentPath}</span>
          </div>
        )}

        {/* Diagnostic counters */}
        <div className="flex items-center gap-2.5 shrink-0 border-l border-white/[0.08] pl-3">
          <button
            onClick={onOpenProblems}
            className="flex items-center gap-1 hover:text-rose-400 cursor-pointer transition-colors text-zinc-400"
            title="Syntax and Lint Errors"
          >
            <AlertCircle size={12} className="text-rose-400" strokeWidth={2} />
            <span>{errorCount} errors</span>
          </button>
          <button
            onClick={onOpenProblems}
            className="flex items-center gap-1 hover:text-amber-400 cursor-pointer transition-colors text-zinc-400"
            title="Diagnostics Warnings"
          >
            <AlertTriangle size={12} className="text-amber-400" strokeWidth={2} />
            <span>{warningCount} warnings</span>
          </button>
        </div>
      </div>

      {/* Right items */}
      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
        <span className="hidden md:inline text-zinc-500 hover:text-zinc-300 cursor-pointer text-[10px]">
          UTF-8
        </span>

        <button
          onClick={onFormatCode}
          title="Format Code with Prettier (⇧⌥F)"
          className="hidden sm:flex items-center gap-1 hover:text-[#00f2ff] cursor-pointer transition-colors text-zinc-400 text-[11px]"
        >
          <Check size={12} className="text-[#00f2ff]" strokeWidth={2.5} />
          <span>Prettier</span>
        </button>

        <button
          onClick={onOpenBranchSwitcher}
          title="Switch Git Branch"
          className="flex items-center gap-1.5 hover:text-purple-300 cursor-pointer transition-colors text-zinc-300 bg-white/[0.04] hover:bg-white/[0.08] px-2 py-0.5 rounded-md border border-white/[0.06]"
        >
          <GitBranch size={12} className="text-[#c084fc]" strokeWidth={2} />
          <span className="truncate max-w-[110px] text-[11px] font-medium">{branchName}</span>
        </button>
      </div>
    </footer>
  );
};
