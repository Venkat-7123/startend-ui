import React, { useState } from 'react';
import {
  PipelineStage,
  StageId,
  DeliverableItem,
  ValidationCheckItem,
} from '../../types';
import { StageCard } from '../pipeline/StageCard';
import { DeliverablesList } from '../pipeline/DeliverablesList';
import { ValidationPanel } from '../pipeline/ValidationPanel';
import { ApprovalGateBanner } from '../pipeline/ApprovalGateBanner';
import { VersionHistoryDrawer } from '../pipeline/VersionHistoryDrawer';
import {
  Workflow,
  History,
  Terminal,
  FileCheck,
  ShieldCheck,
  Bot,
  Play,
  RotateCw,
  Sparkles,
  ArrowRight,
  Layers,
} from 'lucide-react';

interface PipelineStageViewProps {
  stages: Record<StageId, PipelineStage>;
  activeStageId: StageId;
  onSelectStage: (stageId: StageId) => void;
  onApproveStage: (stageId: StageId) => void;
  onRequestChanges: (stageId: StageId, feedback: string) => void;
  onRevalidateStage: (stageId: StageId) => void;
  onRunAgentStep: (stageId: StageId) => void;
  onSelectFileInEditor?: (filePath: string) => void;
}

export const PipelineStageView: React.FC<PipelineStageViewProps> = ({
  stages,
  activeStageId,
  onSelectStage,
  onApproveStage,
  onRequestChanges,
  onRevalidateStage,
  onRunAgentStep,
  onSelectFileInEditor,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'deliverables' | 'validation' | 'telemetry'>('deliverables');
  const [isVersionDrawerOpen, setIsVersionDrawerOpen] = useState(false);

  const stageOrder: StageId[] = ['research', 'planning', 'ui-design', 'frontend'];
  const currentStage = stages[activeStageId] || stages['research'];

  // Next stage name if available
  const currentIndex = stageOrder.indexOf(activeStageId);
  const nextStageId = currentIndex < stageOrder.length - 1 ? stageOrder[currentIndex + 1] : null;
  const nextStage = nextStageId ? stages[nextStageId] : null;

  return (
    <div className="flex-1 flex flex-col bg-[#09090c] overflow-hidden select-none font-sans">
      {/* 1. Top Sequential Stage Navigation Strip */}
      <div className="border-b border-white/[0.08] bg-[#0c0c10] px-4 py-3 flex-shrink-0">
        <div className="flex items-center justify-between gap-3 mb-2.5">
          <div className="flex items-center gap-2">
            <Workflow size={15} className="text-[#00f2ff]" />
            <h2 className="text-[13px] font-bold text-white font-mono uppercase tracking-wider">
              Controlled Development Pipeline
            </h2>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-mono">
            <button
              onClick={() => setIsVersionDrawerOpen(true)}
              className="h-7 px-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 border border-white/[0.08] flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <History size={12} />
              <span>Version History (v{currentStage.currentVersion})</span>
            </button>
          </div>
        </div>

        {/* 4 Sequential Stage Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {stageOrder.map((sId) => (
            <StageCard
              key={sId}
              stage={stages[sId]}
              isActive={activeStageId === sId}
              onSelect={(id) => onSelectStage(id)}
              onApprove={(id) => onApproveStage(id)}
              onRequestChanges={(id) => onRequestChanges(id, 'Refine stage deliverables')}
            />
          ))}
        </div>
      </div>

      {/* 2. Active Stage Header & Context Summary */}
      <div className="border-b border-white/[0.08] bg-[#0e0e14] px-4 py-3 flex-shrink-0">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 max-w-6xl mx-auto w-full">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded-md bg-cyan-400/15 text-cyan-300 font-mono font-bold text-[12px] flex items-center justify-center border border-cyan-400/30">
                {currentStage.order}
              </span>
              <h3 className="text-[16px] font-bold text-white tracking-tight">
                {currentStage.name} Stage
              </h3>
              <span className="text-[11px] font-mono text-zinc-400">
                • {currentStage.subtitle}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-sans font-medium bg-white/[0.06] text-zinc-300 border border-white/[0.08]">
                {currentStage.agentName} ({currentStage.modelBadge})
              </span>
            </div>
            <p className="text-[12px] text-zinc-400 font-mono pl-8">
              {currentStage.inputContext}
            </p>
          </div>

          {/* Sub-tab switcher: Deliverables vs Validation vs Telemetry */}
          <div className="flex items-center gap-1 bg-[#15151c] p-1 rounded-xl border border-white/[0.08] shrink-0 font-mono text-[11px]">
            <button
              onClick={() => setActiveSubTab('deliverables')}
              className={`h-7 px-3 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                activeSubTab === 'deliverables'
                  ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-400/40'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <FileCheck size={12} />
              <span>Deliverables ({currentStage.deliverables.length})</span>
            </button>

            <button
              onClick={() => setActiveSubTab('validation')}
              className={`h-7 px-3 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                activeSubTab === 'validation'
                  ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-400/40'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <ShieldCheck size={12} />
              <span>Validation ({currentStage.validationReport.overallStatus})</span>
            </button>

            <button
              onClick={() => setActiveSubTab('telemetry')}
              className={`h-7 px-3 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                activeSubTab === 'telemetry'
                  ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-400/40'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Terminal size={12} />
              <span>Telemetry ({currentStage.agentTelemetry.logs.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Main Stage Content Body */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-5 max-w-6xl mx-auto w-full">
        {/* Human Approval Gate Banner */}
        <ApprovalGateBanner
          stage={currentStage}
          nextStageName={nextStage ? nextStage.name : undefined}
          onApproveStage={onApproveStage}
          onRequestChanges={onRequestChanges}
          onRunAgent={onRunAgentStep}
        />

        {/* Tab 1: Primary Stage Deliverables */}
        {activeSubTab === 'deliverables' && (
          <div className="space-y-4">
            <DeliverablesList
              deliverables={currentStage.deliverables}
              stageId={currentStage.id}
              onSelectFileInEditor={onSelectFileInEditor}
            />

            {/* Structured Validation Summary directly beneath deliverables */}
            <div className="pt-2">
              <ValidationPanel
                report={currentStage.validationReport}
                onRevalidate={() => onRevalidateStage(currentStage.id)}
                onOpenFile={(filePath) => onSelectFileInEditor && onSelectFileInEditor(filePath)}
              />
            </div>
          </div>
        )}

        {/* Tab 2: Full Validation Suite */}
        {activeSubTab === 'validation' && (
          <ValidationPanel
            report={currentStage.validationReport}
            onRevalidate={() => onRevalidateStage(currentStage.id)}
            onOpenFile={(filePath) => onSelectFileInEditor && onSelectFileInEditor(filePath)}
          />
        )}

        {/* Tab 3: Agent Execution Telemetry & Logs */}
        {activeSubTab === 'telemetry' && (
          <div className="border border-white/[0.08] rounded-xl bg-[#0b0b0e] overflow-hidden shadow-xl">
            <div className="h-8 bg-[#121218] border-b border-white/[0.06] px-3.5 flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <div className="flex items-center gap-2">
                <Bot size={13} className="text-[#00f2ff]" />
                <span className="font-semibold text-zinc-200">
                  {currentStage.agentName} Live Telemetry
                </span>
              </div>
              <span className="text-[10px] text-zinc-500">
                {currentStage.agentTelemetry.logs.length} logged events
              </span>
            </div>

            <div className="p-3.5 space-y-2 font-mono text-[12px] max-h-96 overflow-y-auto">
              {(currentStage?.agentTelemetry?.logs || []).map((log) => (
                <div
                  key={log.id}
                  className="flex items-start gap-3 py-1 px-2 rounded hover:bg-white/[0.02] text-zinc-300"
                >
                  <span className="text-zinc-500 text-[11px] shrink-0 select-none">
                    {log.time}
                  </span>
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-cyan-400/10 text-cyan-300 shrink-0">
                    {log.tag}
                  </span>
                  <span className="break-all flex-1">
                    {Array.isArray(log.content) ? log.content.join(' | ') : log.content}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Version History Drawer */}
      <VersionHistoryDrawer
        stage={currentStage}
        isOpen={isVersionDrawerOpen}
        onClose={() => setIsVersionDrawerOpen(false)}
      />
    </div>
  );
};
