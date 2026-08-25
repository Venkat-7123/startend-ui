import React from 'react';
import { PipelineStage, StageId } from '../../types';
import {
  CheckCircle2,
  Clock,
  Lock,
  Play,
  RotateCw,
  AlertTriangle,
  FileCheck,
  ShieldCheck,
  UserCheck,
  Bot,
} from 'lucide-react';

interface StageCardProps {
  stage: PipelineStage;
  isActive: boolean;
  onSelect: (stageId: StageId) => void;
  onApprove: (stageId: StageId) => void;
  onRequestChanges: (stageId: StageId) => void;
}

export const StageCard: React.FC<StageCardProps> = ({
  stage,
  isActive,
  onSelect,
}) => {
  const isApproved = stage.approvalStatus === 'APPROVED';
  const isPendingReview = stage.approvalStatus === 'PENDING_REVIEW';
  const isChangesRequested = stage.approvalStatus === 'CHANGES_REQUESTED';
  const isValidated = stage.validationStatus === 'VALIDATED';
  const isRunning = stage.executionStatus === 'RUNNING';

  return (
    <div
      onClick={() => !stage.isLocked && onSelect(stage.id)}
      className={`rounded-xl border transition-all duration-150 p-4 select-none ${
        stage.isLocked
          ? 'bg-[#0e0e12]/60 border-white/[0.04] opacity-60 cursor-not-allowed'
          : isActive
          ? 'bg-[#141520] border-cyan-400/50 shadow-[0_0_16px_rgba(0,242,255,0.12)] cursor-pointer'
          : 'bg-[#111116] border-white/[0.08] hover:border-white/[0.2] hover:bg-[#14141c] cursor-pointer'
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`w-7 h-7 rounded-lg flex items-center justify-center font-mono font-bold text-xs shrink-0 ${
              stage.isLocked
                ? 'bg-zinc-800 text-zinc-500'
                : isApproved
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                : 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/30'
            }`}
          >
            {stage.order}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-[14px] font-bold text-white tracking-tight truncate">
                {stage.name}
              </h3>
              <span className="text-[10px] font-mono text-zinc-500 bg-white/[0.05] px-1.5 py-0.2 rounded border border-white/[0.06]">
                v{stage.currentVersion}
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 truncate">
              {stage.subtitle}
            </p>
          </div>
        </div>

        {/* Lock or Approval Indicator */}
        {stage.isLocked ? (
          <span className="flex items-center gap-1 text-[11px] font-mono text-zinc-500 bg-zinc-900/80 px-2 py-0.5 rounded-full border border-white/[0.06] shrink-0">
            <Lock size={11} /> Locked
          </span>
        ) : isApproved ? (
          <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-400/20 shrink-0">
            <CheckCircle2 size={11} /> Approved
          </span>
        ) : isPendingReview ? (
          <span className="flex items-center gap-1 text-[11px] font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-400/20 animate-pulse shrink-0">
            <Clock size={11} /> Review Ready
          </span>
        ) : isChangesRequested ? (
          <span className="flex items-center gap-1 text-[11px] font-mono text-rose-300 bg-rose-500/10 px-2 py-0.5 rounded-full border border-rose-400/20 shrink-0">
            <RotateCw size={11} /> Changes Requested
          </span>
        ) : (
          <span className="flex items-center gap-1 text-[11px] font-mono text-zinc-400 bg-white/[0.05] px-2 py-0.5 rounded-full border border-white/[0.06] shrink-0">
            <Play size={11} /> Ready
          </span>
        )}
      </div>

      {/* Agent & Model Tag */}
      <div className="flex items-center justify-between gap-2 py-1.5 border-t border-b border-white/[0.06] my-2 text-[11px] font-sans">
        <div className="flex items-center gap-1.5 text-zinc-400 min-w-0 truncate">
          <Bot size={12} className="text-zinc-400 shrink-0" />
          <span className="truncate">{stage.agentName}</span>
        </div>
        <span className="text-zinc-300 text-[10px] font-sans font-medium bg-white/[0.06] px-2 py-0.5 rounded-full border border-white/[0.08] shrink-0">
          {stage.modelBadge}
        </span>
      </div>

      {/* Triad Status Badges */}
      <div className="grid grid-cols-3 gap-1.5 pt-1 text-[10px] font-mono">
        {/* 1. Execution */}
        <div className="bg-[#171720] border border-white/[0.05] rounded-lg p-1.5 flex flex-col">
          <span className="text-zinc-500 text-[9px] uppercase tracking-wider flex items-center gap-1">
            <Play size={9} /> Exec
          </span>
          <span
            className={`font-semibold truncate ${
              stage.executionStatus === 'COMPLETED'
                ? 'text-emerald-400'
                : isRunning
                ? 'text-[#00f2ff] animate-pulse'
                : 'text-zinc-500'
            }`}
          >
            {stage.executionStatus}
          </span>
        </div>

        {/* 2. Validation */}
        <div className="bg-[#171720] border border-white/[0.05] rounded-lg p-1.5 flex flex-col">
          <span className="text-zinc-500 text-[9px] uppercase tracking-wider flex items-center gap-1">
            <ShieldCheck size={9} /> Valid
          </span>
          <span
            className={`font-semibold truncate ${
              isValidated
                ? 'text-emerald-400'
                : stage.validationStatus === 'FAILED'
                ? 'text-rose-400'
                : 'text-zinc-500'
            }`}
          >
            {stage.validationStatus}
          </span>
        </div>

        {/* 3. Approval */}
        <div className="bg-[#171720] border border-white/[0.05] rounded-lg p-1.5 flex flex-col">
          <span className="text-zinc-500 text-[9px] uppercase tracking-wider flex items-center gap-1">
            <UserCheck size={9} /> Gate
          </span>
          <span
            className={`font-semibold truncate ${
              isApproved
                ? 'text-emerald-400'
                : isPendingReview
                ? 'text-amber-300'
                : isChangesRequested
                ? 'text-rose-300'
                : 'text-zinc-500'
            }`}
          >
            {stage.approvalStatus.replace('_', ' ')}
          </span>
        </div>
      </div>

      {/* Deliverable Count */}
      <div className="mt-2 pt-1 flex items-center justify-between text-[11px] font-mono text-zinc-500">
        <span className="flex items-center gap-1">
          <FileCheck size={11} className="text-cyan-400" />
          {stage.deliverables.length} Deliverables
        </span>
        <span className="text-zinc-400 text-[10px]">
          {stage.validationReport.checks.filter((c) => c.status === 'PASSED').length}/
          {stage.validationReport.checks.length} checks passed
        </span>
      </div>
    </div>
  );
};
