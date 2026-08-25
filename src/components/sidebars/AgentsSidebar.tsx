import React from 'react';
import { AgentProcess } from '../../types';
import { Bot, X, ChevronRight, Terminal } from 'lucide-react';

interface AgentsSidebarProps {
  agents: AgentProcess[];
  selectedAgentId?: string;
  onSelectAgent: (agentId: string) => void;
  onOpenResearchView: () => void;
  onClose: () => void;
}

export const AgentsSidebar: React.FC<AgentsSidebarProps> = ({
  agents,
  selectedAgentId,
  onSelectAgent,
  onOpenResearchView,
  onClose,
}) => {
  const getStageForAgent = (id: string) => {
    switch (id) {
      case 'research-agent':
        return 'Stage 1: Research';
      case 'planning-agent':
        return 'Stage 2: Planning';
      case 'ui-design-agent':
        return 'Stage 3: UI Design';
      case 'react-agent':
        return 'Stage 4: Frontend';
      default:
        return 'Pipeline Stage';
    }
  };

  return (
    <aside className="w-full h-full border-r border-white/[0.08] bg-[#0c0c10] flex flex-col flex-shrink-0 select-none z-10 font-sans">
      {/* Section Header */}
      <div className="h-9 border-b border-white/[0.08] flex items-center justify-between px-3 text-[11px] font-bold tracking-[0.06em] uppercase text-zinc-400 bg-[#0f0f14]">
        <div className="flex items-center gap-1.5">
          <Bot size={13} className="text-zinc-400" strokeWidth={2} />
          <span className="text-zinc-200">STAGE AGENTS ({agents.length})</span>
        </div>
        <button
          onClick={onClose}
          className="w-6 h-6 flex items-center justify-center hover:text-white text-zinc-500 rounded-md hover:bg-white/[0.06] cursor-pointer transition-colors"
          title="Close Agents"
        >
          <X size={13} strokeWidth={2} />
        </button>
      </div>

      {/* Agent List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 font-sans">
        <div className="text-[11px] font-semibold tracking-[0.08em] uppercase text-zinc-500 font-sans flex items-center justify-between">
          <span>PIPELINE OPERATORS</span>
          <span className="text-zinc-400 font-sans lowercase tracking-normal text-[11px] font-medium">
            all operational
          </span>
        </div>

        <div className="space-y-2">
          {agents.map((agent) => {
            const isSelected = selectedAgentId === agent.id;

            return (
              <div
                key={agent.id}
                className={`p-3 rounded-xl border transition-all space-y-2 cursor-pointer shadow-sm group ${
                  isSelected
                    ? 'bg-[#141520] border-cyan-400/50 shadow-[0_0_12px_rgba(0,242,255,0.08)]'
                    : 'bg-[#111116] border-white/[0.08] hover:border-white/[0.16] hover:bg-[#14141c]'
                }`}
                onClick={() => onSelectAgent(agent.id)}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    <Bot size={14} className="text-zinc-400 flex-shrink-0" strokeWidth={1.8} />
                    <span className="font-sans text-[14px] font-semibold text-white truncate group-hover:text-zinc-200 transition-colors">
                      {agent.name}
                    </span>
                  </div>

                  <span className="h-5 px-2 flex items-center font-sans text-[10px] font-medium rounded-full bg-white/[0.06] text-zinc-300 border border-white/[0.08] shrink-0">
                    {agent.modelBadge || 'Gemini 2.5'}
                  </span>
                </div>

                <div className="font-sans text-[12px] font-medium text-zinc-400">
                  {getStageForAgent(agent.id)}
                </div>

                <p className="font-sans text-[13px] font-normal leading-relaxed text-zinc-400 line-clamp-2">
                  {agent.role || 'Stage reasoning and artifact generator'}
                </p>

                <div className="pt-1.5 border-t border-white/[0.06] flex items-center justify-between font-sans text-[11px] text-zinc-500">
                  <span>{agent.logs.length} telemetry events</span>
                  <span className="text-zinc-400 group-hover:text-zinc-200 flex items-center gap-0.5 font-medium transition-colors">
                    View Telemetry <ChevronRight size={11} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={onOpenResearchView}
          className="w-full h-8 bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white font-sans text-[12px] font-medium rounded-lg border border-white/[0.08] flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm"
        >
          <Terminal size={12} strokeWidth={1.8} className="text-zinc-400" />
          <span>View Execution Telemetry</span>
        </button>
      </div>
    </aside>
  );
};
