import React, { useState, useEffect } from 'react';
import { AgentProcess, AgentLog } from '../../types';
import {
  Globe,
  Workflow,
  Brush,
  Code2,
  PlusCircle,
  X,
  Play,
  Pause,
  Trash2,
  CheckCircle2,
  Terminal,
  Bot,
  Filter,
} from 'lucide-react';

interface ResearchLogsViewProps {
  agents: AgentProcess[];
  selectedAgentId?: string;
  onSelectAgent?: (agentId: string) => void;
  onTriggerAgentStep?: () => void;
  onInjectConstraint: (text: string) => void;
}

export const ResearchLogsView: React.FC<ResearchLogsViewProps> = ({
  agents: initialAgents,
  selectedAgentId = 'research-agent',
  onSelectAgent,
  onTriggerAgentStep,
  onInjectConstraint,
}) => {
  const [agents, setAgents] = useState<AgentProcess[]>(initialAgents);
  const [currentAgentId, setCurrentAgentId] = useState<string>(selectedAgentId);
  const [isAutoStreaming, setIsAutoStreaming] = useState(true);
  const [showInjectModal, setShowInjectModal] = useState(false);
  const [instructionInput, setInstructionInput] = useState('');
  const [filterTag, setFilterTag] = useState<string>('ALL');

  useEffect(() => {
    setAgents(initialAgents);
  }, [initialAgents]);

  useEffect(() => {
    if (selectedAgentId) {
      setCurrentAgentId(selectedAgentId);
    }
  }, [selectedAgentId]);

  // Simulated live streaming logs for active agent
  useEffect(() => {
    if (!isAutoStreaming) return;

    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];

      setAgents((prev) => {
        return prev.map((agent) => {
          if (agent.id === currentAgentId && Math.random() > 0.4) {
            let sampleLog: AgentLog;
            if (agent.id === 'research-agent') {
              sampleLog = {
                id: `log-${Date.now()}`,
                time: timeStr,
                tag: 'HTTP',
                content: `[GET] /api/v4/healthcheck [Latency ${Math.floor(Math.random() * 15 + 4)}ms] -> 200 OK`,
              };
            } else if (agent.id === 'planning-agent') {
              sampleLog = {
                id: `log-${Date.now()}`,
                time: timeStr,
                tag: 'NODE',
                content: `Evaluated branch dependency DAG #${Math.floor(Math.random() * 90 + 10)} -> validated clean`,
              };
            } else if (agent.id === 'ui-design-agent') {
              sampleLog = {
                id: `log-${Date.now()}`,
                time: timeStr,
                tag: 'TOKENS',
                content: `AST token batch synchronized: viewport constraint 1280px matched.`,
              };
            } else {
              sampleLog = {
                id: `log-${Date.now()}`,
                time: timeStr,
                tag: 'SYNC',
                content: `Incremental module rebuild verified with 0 diagnostic errors.`,
              };
            }
            return {
              ...agent,
              logs: [...agent.logs.slice(-25), sampleLog],
            };
          }
          return agent;
        });
      });
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoStreaming, currentAgentId]);

  const activeAgent = agents.find((a) => a.id === currentAgentId) || agents[0];

  const handleAgentChange = (id: string) => {
    setCurrentAgentId(id);
    if (onSelectAgent) {
      onSelectAgent(id);
    }
  };

  const handleInjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!instructionInput.trim() || !activeAgent) return;

    const text = instructionInput.trim();
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];

    setAgents((prev) =>
      prev.map((agent) => {
        if (agent.id === activeAgent.id) {
          const updateLog: AgentLog = {
            id: `direct-up-${Date.now()}`,
            time: timeStr,
            tag: 'DIRECTIVE',
            content: [
              `User Directive Injected to ${agent.name}:`,
              `> ${text}`,
              `> Status: Processing constraint...`,
            ],
          };
          return {
            ...agent,
            logs: [...agent.logs, updateLog],
          };
        }
        return agent;
      })
    );

    onInjectConstraint(text);
    setInstructionInput('');
    setShowInjectModal(false);
  };

  const handleClearLogs = () => {
    if (!activeAgent) return;
    setAgents((prev) =>
      prev.map((agent) => (agent.id === activeAgent.id ? { ...agent, logs: [] } : agent))
    );
  };

  const getAgentIcon = (id: string) => {
    if (id === 'research-agent') return <Globe size={14} className="text-[#00f2ff]" />;
    if (id === 'planning-agent') return <Workflow size={14} className="text-[#c084fc]" />;
    if (id === 'ui-design-agent') return <Brush size={14} className="text-cyan-300" />;
    return <Code2 size={14} className="text-purple-300" />;
  };

  const filteredLogs = activeAgent
    ? activeAgent.logs.filter((log) => {
        if (filterTag === 'ALL') return true;
        return log.tag === filterTag;
      })
    : [];

  const availableTags = activeAgent
    ? ['ALL', ...Array.from(new Set(activeAgent.logs.map((l) => l.tag)))]
    : ['ALL'];

  return (
    <div className="flex-1 flex flex-col bg-[#09090c] overflow-hidden select-none font-sans">
      {/* Top Header: Agent Switcher Bar */}
      <div className="h-10 border-b border-white/[0.08] bg-[#0e0e14] px-4 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-1.5 overflow-x-auto min-w-0">
          <span className="text-[11px] font-mono font-bold text-zinc-500 uppercase tracking-wider mr-1 flex items-center gap-1.5 shrink-0">
            <Bot size={13} className="text-[#00f2ff]" />
            Agent:
          </span>

          {agents.map((agent) => {
            const isSelected = agent.id === activeAgent?.id;
            const isIdle = agent.status === 'WAITING' || agent.status === 'IDLE';

            return (
              <button
                key={agent.id}
                onClick={() => handleAgentChange(agent.id)}
                className={`h-7 px-3 rounded-lg text-[11px] font-mono flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-[#181824] text-cyan-300 font-bold border border-cyan-400/40 shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isIdle
                      ? 'bg-zinc-600'
                      : isSelected
                      ? 'bg-[#00f2ff] shadow-[0_0_8px_#00f2ff] animate-pulse'
                      : 'bg-cyan-500/70'
                  }`}
                />
                <span>{agent.name}</span>
                <span className="text-[9px] px-1 rounded bg-white/[0.06] text-zinc-400 font-normal">
                  {agent.logs.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 flex-shrink-0 pl-2">
          <button
            onClick={() => setIsAutoStreaming(!isAutoStreaming)}
            className={`h-7 px-2.5 rounded-lg text-[11px] font-mono border transition-all flex items-center gap-1.5 cursor-pointer ${
              isAutoStreaming
                ? 'bg-cyan-500/10 text-cyan-300 border-cyan-400/30'
                : 'bg-white/[0.04] text-zinc-500 border-white/[0.08]'
            }`}
            title={isAutoStreaming ? 'Pause real-time streaming' : 'Resume real-time streaming'}
          >
            {isAutoStreaming ? <Pause size={11} /> : <Play size={11} />}
            <span>{isAutoStreaming ? 'Streaming' : 'Paused'}</span>
          </button>

          <button
            onClick={() => setShowInjectModal(true)}
            className="h-7 px-3 rounded-lg bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-300 border border-cyan-400/30 text-[11px] font-medium flex items-center gap-1.5 cursor-pointer transition-all shadow-sm"
          >
            <PlusCircle size={12} />
            <span>Send Directive</span>
          </button>

          <button
            onClick={handleClearLogs}
            className="h-7 w-7 rounded-lg text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 flex items-center justify-center transition-colors cursor-pointer"
            title="Clear current agent logs"
          >
            <Trash2 size={12} />
          </button>
        </div>
      </div>

      {/* Main Single Agent View */}
      {activeAgent ? (
        <div className="flex-1 flex flex-col overflow-hidden p-4 md:p-6 space-y-4 max-w-5xl w-full mx-auto">
          {/* Agent Information Header */}
          <div className="p-4 rounded-xl bg-[#111116] border border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center">
                  {getAgentIcon(activeAgent.id)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-[15px] font-bold text-white tracking-tight">
                      {activeAgent.name}
                    </h2>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-purple-500/15 text-purple-300 border border-purple-400/20">
                      {activeAgent.modelBadge || 'Interactions API'}
                    </span>
                  </div>
                  <p className="text-[12px] text-zinc-400 font-mono">
                    {activeAgent.role || 'Autonomous reasoning and task processing agent'}
                  </p>
                </div>
              </div>
            </div>

            {/* Essential Metrics */}
            <div className="flex items-center gap-2 font-mono text-[11px]">
              <div className="px-3 py-1.5 bg-[#171720] border border-white/[0.06] rounded-lg">
                <span className="text-zinc-500 block text-[9px] uppercase">Status</span>
                <span className="text-cyan-300 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00f2ff] animate-pulse" />
                  {activeAgent.status}
                </span>
              </div>
              <div className="px-3 py-1.5 bg-[#171720] border border-white/[0.06] rounded-lg">
                <span className="text-zinc-500 block text-[9px] uppercase">Events</span>
                <span className="text-white font-bold">{activeAgent.logs.length} logged</span>
              </div>
              <div className="px-3 py-1.5 bg-[#171720] border border-white/[0.06] rounded-lg">
                <span className="text-zinc-500 block text-[9px] uppercase">Health</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 size={11} /> OK
                </span>
              </div>
            </div>
          </div>

          {/* Filter Bar */}
          {availableTags.length > 2 && (
            <div className="flex items-center gap-1.5 overflow-x-auto text-[11px] font-mono select-none">
              <span className="text-zinc-500 flex items-center gap-1 text-[10px] uppercase font-bold mr-1">
                <Filter size={11} /> Filter:
              </span>
              {availableTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setFilterTag(tag)}
                  className={`h-6 px-2 rounded-md transition-colors cursor-pointer ${
                    filterTag === tag
                      ? 'bg-cyan-400/20 text-cyan-300 font-bold border border-cyan-400/40'
                      : 'bg-white/[0.04] text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}

          {/* Live Monospace Log Terminal */}
          <div className="flex-1 border border-white/[0.08] rounded-xl bg-[#0b0b0e] overflow-hidden flex flex-col shadow-xl">
            <div className="h-8 bg-[#121218] border-b border-white/[0.06] px-3.5 flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <div className="flex items-center gap-2">
                <Terminal size={12} className="text-[#00f2ff]" />
                <span className="font-semibold text-zinc-300">Live Execution Log</span>
              </div>
              <span className="text-zinc-500 text-[10px]">
                Showing {filteredLogs.length} events
              </span>
            </div>

            <div className="flex-1 overflow-y-auto p-3.5 space-y-2 font-mono text-[12px]">
              {filteredLogs.length > 0 ? (
                filteredLogs.map((log) => {
                  const isWarn = log.tag === 'WARN' || log.isWarning;
                  const isDirective = log.tag === 'DIRECTIVE';

                  if (Array.isArray(log.content)) {
                    return (
                      <div
                        key={log.id}
                        className={`border rounded-lg p-3 space-y-1.5 my-1.5 ${
                          isDirective
                            ? 'bg-purple-950/20 border-purple-500/30'
                            : 'bg-[#121218] border-white/[0.06]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-zinc-500 text-[11px] select-none">{log.time}</span>
                          <span
                            className={`font-bold text-[11px] px-1.5 py-0.2 rounded ${
                              isDirective
                                ? 'bg-purple-500/20 text-purple-300'
                                : 'bg-cyan-500/10 text-cyan-400'
                            }`}
                          >
                            {log.tag}
                          </span>
                          <span className="text-white font-medium text-[12px]">
                            {log.content[0]}
                          </span>
                        </div>
                        <div className="pl-16 space-y-1 text-zinc-400 text-[11px]">
                          {log.content.slice(1).map((line, lIdx) => (
                            <div key={lIdx} className="flex items-start gap-1">
                              <span className="text-zinc-600">•</span>
                              <span
                                className={
                                  line.startsWith('>')
                                    ? 'text-purple-300 font-semibold'
                                    : 'text-zinc-300'
                                }
                              >
                                {line}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={log.id}
                      className={`flex items-start gap-3 py-1 px-2 rounded hover:bg-white/[0.02] transition-colors leading-relaxed ${
                        isWarn ? 'text-rose-300 bg-rose-500/5' : 'text-zinc-300'
                      }`}
                    >
                      <span className="text-zinc-500 text-[11px] select-none shrink-0">
                        {log.time}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.2 rounded shrink-0 ${
                          isWarn
                            ? 'bg-rose-500/20 text-rose-300'
                            : 'bg-cyan-400/10 text-cyan-300'
                        }`}
                      >
                        {log.tag}
                      </span>
                      <span className="break-all flex-1 text-[12px]">{log.content}</span>
                    </div>
                  );
                })
              ) : (
                <div className="flex flex-col items-center justify-center h-48 text-zinc-500 space-y-2">
                  <Terminal size={24} className="text-zinc-600" />
                  <p className="text-[12px]">No log entries found for this filter.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}

      {/* Direct Constraint / Directive Modal */}
      {showInjectModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-[#121218] border border-white/[0.1] rounded-2xl w-full max-w-md p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <div className="flex items-center gap-2">
                <Bot size={15} className="text-[#00f2ff]" />
                <h3 className="text-[14px] font-bold text-white">
                  Send Directive to {activeAgent?.name}
                </h3>
              </div>
              <button
                onClick={() => setShowInjectModal(false)}
                className="text-zinc-400 hover:text-white rounded-md p-1 cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>

            <form onSubmit={handleInjectSubmit} className="space-y-4 font-mono">
              <div className="space-y-1.5">
                <label className="text-[11px] text-zinc-400 font-medium">
                  Constraint or Execution Directive
                </label>
                <textarea
                  value={instructionInput}
                  onChange={(e) => setInstructionInput(e.target.value)}
                  placeholder={`e.g. "Focus indexing on components/UI tokens and enforce zero latency caching"`}
                  rows={3}
                  className="w-full bg-[#09090c] border border-white/[0.12] focus:border-cyan-400 rounded-xl p-3 text-[12px] text-white outline-none resize-none placeholder:text-zinc-600 shadow-inner"
                  autoFocus
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowInjectModal(false)}
                  className="px-3 py-1.5 text-[12px] text-zinc-400 hover:text-white rounded-lg hover:bg-white/[0.05] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-[12px] font-semibold bg-[#00f2ff] hover:bg-cyan-300 text-cyan-950 rounded-lg shadow-sm cursor-pointer transition-all"
                >
                  Inject Directive
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
