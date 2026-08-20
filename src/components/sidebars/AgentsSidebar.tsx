import React from 'react';
import { AgentProcess } from '../../types';
import { Bot, X, ChevronRight, Cpu } from 'lucide-react';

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
  return (
    <aside className="w-64 md:w-72 border-r border-white/[0.08] bg-[#0c0c10] flex flex-col flex-shrink-0 select-none z-10 font-sans">
      {/* Section Header */}
      <div className="h-9 border-b border-white/[0.08] flex items-center justify-between px-3 text-[11px] font-bold tracking-[0.06em] uppercase text-zinc-400 bg-[#0f0f14]">
        <div className="flex items-center gap-1.5">
          <Bot size={13} className="text-[#00f2ff]" strokeWidth={2.2} />
          <span className="text-zinc-200">AGENTS ({agents.length})</span>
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
        <div className="text-[10px] font-bold tracking-[0.08em] uppercase text-zinc-500 font-mono flex items-center justify-between">
          <span>ACTIVE SWARM</span>
          <span className="text-emerald-400 font-mono lowercase tracking-normal text-[10px]">
            all operational
          </span>
        </div>

        <div className="space-y-2">
          {agents.map((agent) => {
            const isIdle = agent.status === 'WAITING' || agent.status === 'IDLE';
            const isSelected = selectedAgentId === agent.id;

            return (
              <div
                key={agent.id}
                className={`p-3 rounded-xl border transition-all space-y-2 cursor-pointer shadow-sm group ${
                  isSelected
                    ? 'bg-[#141520] border-cyan-400/50 shadow-[0_0_12px_rgba(0,242,255,0.12)]'
                    : 'bg-[#111116] border-white/[0.08] hover:border-cyan-400/40 hover:bg-[#14141c]'
                }`}
                onClick={() => onSelectAgent(agent.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-2 h-2 rounded-full flex-shrink-0 ${
                        isIdle
                          ? 'bg-zinc-600'
                          : 'bg-[#00f2ff] shadow-[0_0_8px_#00f2ff] animate-pulse'
                      }`}
                    />
                    <span className="text-[13px] font-semibold text-white truncate group-hover:text-cyan-300 transition-colors">
                      {agent.name}
                    </span>
                  </div>

                  <span className="h-5 px-2 flex items-center text-[10px] font-bold font-mono rounded-full bg-purple-500/10 text-purple-300 border border-purple-400/20">
                    {agent.modelBadge || 'Gemini 2.5'}
                  </span>
                </div>

                <p className="text-[12px] leading-relaxed text-zinc-400 line-clamp-2">
                  {agent.role || 'Autonomous reasoning and execution agent'}
                </p>

                <div className="pt-1.5 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-zinc-500">
                  <span>{agent.logs.length} logs</span>
                  <span className="text-cyan-300 flex items-center gap-0.5 group-hover:underline">
                    View Logs <ChevronRight size={11} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={onOpenResearchView}
          className="w-full h-8 bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-300 text-[12px] font-semibold rounded-lg border border-cyan-400/30 flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm"
        >
          <Cpu size={12} strokeWidth={2} />
          <span>View All Agents Swarm</span>
        </button>
      </div>
    </aside>
  );
};
