import React from 'react';
import { PipelineStage, StageVersionSnapshot } from '../../types';
import { History, X, CheckCircle2, RotateCcw, Clock, Layers } from 'lucide-react';

interface VersionHistoryDrawerProps {
  stage: PipelineStage;
  isOpen: boolean;
  onClose: () => void;
  onRestoreVersion?: (version: number) => void;
}

export const VersionHistoryDrawer: React.FC<VersionHistoryDrawerProps> = ({
  stage,
  isOpen,
  onClose,
  onRestoreVersion,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end animate-fade-in select-none font-sans">
      <div className="w-full max-w-md bg-[#101016] border-l border-white/[0.1] h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="h-12 border-b border-white/[0.08] px-4 flex items-center justify-between bg-[#13131b]">
          <div className="flex items-center gap-2">
            <History size={16} className="text-[#00f2ff]" />
            <h3 className="text-[13px] font-bold text-white font-mono uppercase tracking-wider">
              {stage.name} Version History
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center text-zinc-400 hover:text-white rounded-lg hover:bg-white/[0.06] cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 font-mono text-[12px]">
          {/* Current Active Version */}
          <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-400/30 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-cyan-400/20 text-cyan-300 font-bold text-[11px]">
                  v{stage.currentVersion} (Current)
                </span>
                <span className="text-zinc-400 text-[11px]">Active</span>
              </div>
              <span className="text-emerald-400 text-[10px] bg-emerald-500/10 px-1.5 py-0.2 rounded border border-emerald-400/20">
                {stage.approvalStatus}
              </span>
            </div>
            <p className="text-zinc-300 font-sans text-[12px]">
              Latest validated deliverable set with {stage.deliverables.length} artifacts.
            </p>
          </div>

          {/* Previous snapshots if any */}
          {stage.versionHistory.length > 0 ? (
            stage.versionHistory.map((snap) => (
              <div
                key={snap.version}
                className="p-3.5 rounded-xl bg-[#14141c] border border-white/[0.06] space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded bg-white/[0.06] text-zinc-300 font-bold text-[11px]">
                    v{snap.version}
                  </span>
                  <span className="text-zinc-500 text-[10px]">{snap.timestamp}</span>
                </div>
                <p className="text-zinc-400 font-sans text-[12px]">{snap.summary}</p>
                {onRestoreVersion && (
                  <button
                    onClick={() => onRestoreVersion(snap.version)}
                    className="text-cyan-300 text-[11px] hover:underline flex items-center gap-1 cursor-pointer pt-1"
                  >
                    <RotateCcw size={11} /> Rollback to v{snap.version}
                  </button>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-zinc-500 font-sans text-[12px]">
              No previous version rollbacks for this stage yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
