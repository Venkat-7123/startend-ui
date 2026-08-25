import React, { useState } from 'react';
import { PipelineStage, StageId } from '../../types';
import {
  CheckCircle2,
  RotateCw,
  Clock,
  Sparkles,
  Lock,
  MessageSquarePlus,
  Play,
  ArrowRight,
} from 'lucide-react';

interface ApprovalGateBannerProps {
  stage: PipelineStage;
  nextStageName?: string;
  onApproveStage: (stageId: StageId) => void;
  onRequestChanges: (stageId: StageId, feedback: string) => void;
  onRunAgent: (stageId: StageId) => void;
}

export const ApprovalGateBanner: React.FC<ApprovalGateBannerProps> = ({
  stage,
  nextStageName,
  onApproveStage,
  onRequestChanges,
  onRunAgent,
}) => {
  const [feedbackText, setFeedbackText] = useState('');
  const [showFeedbackInput, setShowFeedbackInput] = useState(false);

  const isApproved = stage.approvalStatus === 'APPROVED';
  const isPendingReview = stage.approvalStatus === 'PENDING_REVIEW';
  const isChangesRequested = stage.approvalStatus === 'CHANGES_REQUESTED';
  const isLocked = stage.isLocked;

  const handleApprove = () => {
    onApproveStage(stage.id);
  };

  const handleRejectOrChanges = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;
    onRequestChanges(stage.id, feedbackText.trim());
    setFeedbackText('');
    setShowFeedbackInput(false);
  };

  if (isLocked) {
    return (
      <div className="p-4 rounded-xl bg-[#101015] border border-white/[0.06] flex items-center justify-between gap-3 text-[12px] font-mono text-zinc-400 select-none">
        <div className="flex items-center gap-2">
          <Lock size={15} className="text-zinc-500" />
          <span>Stage Locked. Await approval of preceding upstream stage.</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`p-4 rounded-xl border font-sans select-none transition-all shadow-lg ${
        isApproved
          ? 'bg-[#0f1915] border-emerald-500/30'
          : isPendingReview
          ? 'bg-[#181824] border-cyan-400/40 shadow-[0_0_24px_rgba(0,242,255,0.08)]'
          : isChangesRequested
          ? 'bg-[#1a1215] border-rose-500/30'
          : 'bg-[#111116] border-white/[0.08]'
      }`}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Left Status & Context */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-400">
              HUMAN APPROVAL GATE
            </span>
            <span
              className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                isApproved
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                  : isPendingReview
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                  : isChangesRequested
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-400/30'
                  : 'bg-white/[0.06] text-zinc-400'
              }`}
            >
              {stage.approvalStatus.replace('_', ' ')}
            </span>
          </div>

          <p className="text-[13px] text-zinc-200">
            {isApproved ? (
              <span className="text-emerald-300 flex items-center gap-1.5 font-medium">
                <CheckCircle2 size={15} />
                Stage deliverables approved (v{stage.currentVersion}). Downstream stage is unlocked.
              </span>
            ) : isPendingReview ? (
              <span>
                {stage.deliverables.length} deliverables and structured validation ready for your review.
              </span>
            ) : isChangesRequested ? (
              <span className="text-rose-300">
                Changes requested. Adjust context or rerun stage agent to generate v{stage.currentVersion + 1}.
              </span>
            ) : (
              <span>Stage ready for execution.</span>
            )}
          </p>
        </div>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap shrink-0">
          {!isApproved && (
            <>
              <button
                type="button"
                onClick={() => setShowFeedbackInput((prev) => !prev)}
                className="h-8 px-3 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 text-[12px] font-medium border border-white/[0.1] flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <RotateCw size={12} />
                <span>Request Changes</span>
              </button>

              <button
                type="button"
                onClick={handleApprove}
                className="h-8 px-4 rounded-lg bg-[#00f2ff] hover:bg-cyan-300 text-[#042f2e] text-[12px] font-bold shadow-md flex items-center gap-1.5 cursor-pointer transition-all hover:scale-[1.02]"
              >
                <CheckCircle2 size={14} />
                <span>Approve Stage</span>
                {nextStageName && (
                  <ArrowRight size={13} className="text-[#042f2e]" />
                )}
              </button>
            </>
          )}

          {isApproved && nextStageName && (
            <div className="text-[11px] font-mono text-zinc-400 bg-white/[0.04] px-3 py-1.5 rounded-lg border border-white/[0.06] flex items-center gap-1.5">
              <span>Next Stage:</span>
              <strong className="text-cyan-300">{nextStageName}</strong>
            </div>
          )}
        </div>
      </div>

      {/* Changes / Feedback Input Drawer */}
      {showFeedbackInput && (
        <form
          onSubmit={handleRejectOrChanges}
          className="mt-3 pt-3 border-t border-white/[0.08] space-y-2 animate-fade-in font-mono"
        >
          <label className="text-[11px] text-zinc-400 block">
            Describe changes or refinement directive for {stage.agentName}:
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              placeholder="e.g. Add rate-limit retry logic to API specs and use tab navigation..."
              className="flex-1 bg-[#09090c] border border-white/[0.12] focus:border-cyan-400 rounded-lg px-3 py-1.5 text-[12px] text-white outline-none"
              autoFocus
            />
            <button
              type="submit"
              disabled={!feedbackText.trim()}
              className="h-8 px-3 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-[12px] font-semibold border border-rose-500/30 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Submit & Rerun
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
