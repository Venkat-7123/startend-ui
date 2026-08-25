import React from 'react';
import { PipelineStage, StageId } from '../../types';
import {
  Workflow,
  X,
  CheckCircle2,
  Lock,
  Clock,
  RotateCw,
  Play,
  FileText,
} from 'lucide-react';

interface PlanSidebarProps {
  stages: Record<StageId, PipelineStage>;
  activeStageId: StageId;
  onSelectStage: (stageId: StageId) => void;
  onClose: () => void;
}

export const PlanSidebar: React.FC<PlanSidebarProps> = ({
  stages,
  activeStageId,
  onSelectStage,
  onClose,
}) => {
  const stageOrder: StageId[] = ['research', 'planning', 'ui-design', 'frontend'];

  const approvedCount = stageOrder.filter(
    (id) => stages[id]?.approvalStatus === 'APPROVED'
  ).length;

  return (
    <aside className="w-full h-full border-r border-white/[0.08] bg-[#0c0c10] flex flex-col flex-shrink-0 select-none z-10 font-sans">
      {/* Section Header */}
      <div className="h-9 border-b border-white/[0.08] flex items-center justify-between px-3 text-[11px] font-bold tracking-[0.06em] uppercase text-zinc-400 bg-[#0f0f14]">
        <div className="flex items-center gap-1.5">
          <Workflow size={13} className="text-zinc-400" strokeWidth={2} />
          <span className="text-zinc-200">STAGE SPECIFICATIONS</span>
        </div>
        <button
          onClick={onClose}
          className="w-6 h-6 flex items-center justify-center hover:text-white text-zinc-500 rounded-md hover:bg-white/[0.06] cursor-pointer transition-colors"
          title="Close Stages"
        >
          <X size={13} strokeWidth={2} />
        </button>
      </div>

      {/* Stage Navigation list */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 font-sans">
        <div className="text-[11px] font-semibold tracking-[0.08em] uppercase text-zinc-500 font-sans flex items-center justify-between">
          <span>PIPELINE DOCUMENTS</span>
          <span className="text-zinc-400 font-sans text-[11px] font-medium tracking-normal">
            {approvedCount}/4 Approved
          </span>
        </div>

        <div className="space-y-2">
          {stageOrder.map((stageId) => {
            const stage = stages[stageId];
            if (!stage) return null;

            const isSelected = activeStageId === stageId;
            const isApproved = stage.approvalStatus === 'APPROVED';
            const isPendingReview = stage.approvalStatus === 'PENDING_REVIEW';
            const isChangesRequested = stage.approvalStatus === 'CHANGES_REQUESTED';
            const isLocked = stage.isLocked;

            return (
              <div
                key={stage.id}
                onClick={() => {
                  if (!isLocked) {
                    onSelectStage(stage.id);
                  }
                }}
                className={`p-3 rounded-xl border transition-all duration-150 space-y-2 select-none ${
                  isLocked
                    ? 'bg-[#0e0e12]/60 border-white/[0.04] opacity-50 cursor-not-allowed'
                    : isSelected
                    ? 'bg-[#141520] border-cyan-400/50 shadow-md cursor-pointer'
                    : 'bg-[#111116] border-white/[0.08] hover:border-white/[0.16] hover:bg-[#14141c] cursor-pointer'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText
                      size={14}
                      className={
                        isLocked
                          ? 'text-zinc-600'
                          : isApproved
                          ? 'text-emerald-400'
                          : isSelected
                          ? 'text-[#00f2ff]'
                          : 'text-zinc-400'
                      }
                    />
                    <span className="font-sans text-[14px] font-semibold text-white truncate">
                      {stage.id}.md
                    </span>
                  </div>

                  {/* Semantic Status Badge */}
                  {isLocked ? (
                    <span className="font-sans text-[11px] font-medium text-zinc-500 flex items-center gap-1 shrink-0">
                      <Lock size={10} /> Locked
                    </span>
                  ) : isApproved ? (
                    <span className="font-sans text-[11px] font-medium text-emerald-400 flex items-center gap-1 shrink-0">
                      <CheckCircle2 size={11} strokeWidth={2} /> Approved
                    </span>
                  ) : isPendingReview ? (
                    <span className="font-sans text-[11px] font-medium text-amber-400 flex items-center gap-1 shrink-0">
                      <Clock size={11} /> Review
                    </span>
                  ) : isChangesRequested ? (
                    <span className="font-sans text-[11px] font-medium text-rose-400 flex items-center gap-1 shrink-0">
                      <RotateCw size={10} /> Changes
                    </span>
                  ) : (
                    <span className="font-sans text-[11px] font-medium text-zinc-400 flex items-center gap-1 shrink-0">
                      <Play size={10} /> Ready
                    </span>
                  )}
                </div>

                <div className="text-[12px] font-normal text-zinc-400 font-sans">
                  <strong className="text-zinc-200 font-semibold">Stage {stage.order}:</strong> {stage.name}
                  <p className="font-sans text-[13px] font-normal text-zinc-400 line-clamp-1 mt-0.5">{stage.subtitle}</p>
                </div>

                {/* Subtext info */}
                <div className="pt-1 flex items-center justify-between font-sans text-[11px] border-t border-white/[0.04] text-zinc-500">
                  <span className="font-medium text-zinc-400">{stage.agentName}</span>
                  <span className="text-zinc-400 font-mono text-[11px] font-medium">v{stage.currentVersion}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
};
