import React from 'react';
import { Workflow, X, CheckCircle2, Loader2, Circle, Terminal } from 'lucide-react';

interface PlanSidebarProps {
  onClose: () => void;
  onOpenResearchView: () => void;
}

export const PlanSidebar: React.FC<PlanSidebarProps> = ({
  onClose,
  onOpenResearchView,
}) => {
  const stages = [
    {
      id: 's1',
      title: 'Research & Specs',
      description: 'Dependency graph, API contracts, and architecture patterns',
      status: 'VALIDATED',
      statusType: 'validated',
      agent: 'Research Agent',
    },
    {
      id: 's2',
      title: 'Topological Planning',
      description: 'Component hierarchy tree and reactive data pathways',
      status: 'VALIDATED',
      statusType: 'validated',
      agent: 'Planning Agent',
    },
    {
      id: 's3',
      title: 'UI Design Synthesis',
      description: 'Design token AST and component primitives with live preview',
      status: 'RUNNING',
      statusType: 'running',
      agent: 'UI Design Agent',
    },
    {
      id: 's4',
      title: 'React Code Generator',
      description: 'Component synthesis, props validation, and state wiring',
      status: 'PENDING',
      statusType: 'pending',
      agent: 'React Agent',
    },
  ];

  return (
    <aside className="w-64 md:w-72 border-r border-white/[0.08] bg-[#0c0c10] flex flex-col flex-shrink-0 select-none z-10 font-sans">
      {/* Section Header */}
      <div className="h-9 border-b border-white/[0.08] flex items-center justify-between px-3 text-[11px] font-bold tracking-[0.06em] uppercase text-zinc-400 bg-[#0f0f14]">
        <div className="flex items-center gap-1.5">
          <Workflow size={13} className="text-[#00f2ff]" strokeWidth={2.2} />
          <span className="text-zinc-200">PIPELINE STAGES</span>
        </div>
        <button
          onClick={onClose}
          className="w-6 h-6 flex items-center justify-center hover:text-white text-zinc-500 rounded-md hover:bg-white/[0.06] cursor-pointer transition-colors"
          title="Close Stages"
        >
          <X size={13} strokeWidth={2} />
        </button>
      </div>

      {/* Stage Navigation & Plan list */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 font-sans">
        <div className="text-[10px] font-bold tracking-[0.08em] uppercase text-zinc-500 font-mono flex items-center justify-between">
          <span>FOUR-STAGE PIPELINE</span>
          <span className="text-cyan-400 font-mono text-[10px] lowercase tracking-normal">2/4 completed</span>
        </div>

        <div className="space-y-2.5">
          {stages.map((stage) => {
            const isValidated = stage.statusType === 'validated';
            const isRunning = stage.statusType === 'running';

            return (
              <div
                key={stage.id}
                onClick={onOpenResearchView}
                className="p-3 rounded-xl border border-white/[0.08] bg-[#111116] hover:border-cyan-400/40 hover:bg-[#14141c] cursor-pointer transition-all duration-150 space-y-2 shadow-sm group"
              >
                <div className="flex items-center justify-between">
                  <div className="text-[13px] font-semibold text-white group-hover:text-cyan-300 transition-colors">
                    {stage.title}
                  </div>

                  <span
                    className={`text-[10px] font-mono font-bold flex items-center gap-1 ${
                      isValidated
                        ? 'text-emerald-400'
                        : isRunning
                        ? 'text-[#00f2ff]'
                        : 'text-zinc-500'
                    }`}
                  >
                    {isValidated && <CheckCircle2 size={11} strokeWidth={2.5} />}
                    {isRunning && <Loader2 size={11} className="animate-spin" />}
                    {stage.statusType === 'pending' && <Circle size={10} />}
                    <span>{stage.status}</span>
                  </span>
                </div>

                <p className="text-[12px] leading-relaxed text-zinc-400">
                  {stage.description}
                </p>

                <div className="pt-1 flex items-center gap-1.5 text-[11px] text-zinc-500 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00f2ff]" />
                  <span>{stage.agent}</span>
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={onOpenResearchView}
          className="w-full h-8 bg-white/[0.04] hover:bg-white/[0.08] text-cyan-300 text-[12px] font-medium rounded-lg border border-white/[0.08] flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm"
        >
          <Terminal size={12} strokeWidth={2} />
          <span>View Real-time Logs</span>
        </button>
      </div>
    </aside>
  );
};
