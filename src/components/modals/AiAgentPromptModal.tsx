import React, { useState } from 'react';
import { Bot, X, Zap } from 'lucide-react';

interface AiAgentPromptModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunchAgentPipeline: (prompt: string) => void;
}

export const AiAgentPromptModal: React.FC<AiAgentPromptModalProps> = ({
  isOpen,
  onClose,
  onLaunchAgentPipeline,
}) => {
  const [promptText, setPromptText] = useState(
    'Build a real-time analytics dashboard with interactive WebGL chart widgets, dark mode noir palette, and simulated IoT sensor streams.'
  );

  if (!isOpen) return null;

  const samplePrompts = [
    'Build a multi-agent coding copilot with split AST wireframe preview and live TypeScript synchronization.',
    'Build a high-frequency trading order book visualization with depth charts and WebSocket feeds.',
    'Build an AI voice agent playground with audio spectrum analyzer and live speech token logs.',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 select-none font-sans animate-fade-in">
      <div className="w-full max-w-xl bg-[#121217] border border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-scale-up">
        {/* Header */}
        <div className="h-12 border-b border-white/[0.08] px-5 flex items-center justify-between bg-[#16161f]">
          <div className="flex items-center gap-2.5">
            <Bot size={18} className="text-[#00f2ff]" />
            <span className="text-[15px] font-semibold text-white">
              Launch Agent Swarm Synthesis
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center text-zinc-400 hover:text-white rounded-md hover:bg-white/[0.08] cursor-pointer transition-colors"
          >
            <X size={15} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 text-[13px] bg-[#0b0b0e]">
          <p className="text-zinc-300 leading-relaxed text-[13px]">
            Describe what you want to build. The 4-agent pipeline (Research, Planning, UI Design, and React) will synthesize requirements, generate architecture, create wireframes, and generate typed code in parallel.
          </p>

          <div className="space-y-1.5">
            <label className="text-[12px] font-medium text-zinc-300 block">Architecture &amp; Feature Prompt</label>
            <textarea
              rows={4}
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              placeholder="e.g. Build a photo sharing app with tag filters and dark theme..."
              className="w-full bg-[#14141c] border border-white/[0.1] focus:border-[#00f2ff] text-white p-3 text-[13px] font-mono rounded-xl outline-none leading-relaxed shadow-inner"
              autoFocus
            />
          </div>

          <div className="space-y-2">
            <div className="text-[10px] font-bold tracking-[0.08em] uppercase text-zinc-500 font-mono">
              PRE-CONFIGURED BLUEPRINTS
            </div>
            <div className="space-y-2">
              {samplePrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => setPromptText(p)}
                  className="w-full text-left p-3 rounded-xl bg-[#14141c] hover:bg-[#1c1c26] text-zinc-300 hover:text-cyan-300 text-[12px] leading-relaxed border border-white/[0.06] hover:border-cyan-400/30 transition-all cursor-pointer shadow-sm"
                >
                  &ldquo;{p}&rdquo;
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="h-12 border-t border-white/[0.08] px-5 flex items-center justify-end gap-2.5 bg-[#16161f]">
          <button
            onClick={onClose}
            className="h-8 px-4 rounded-lg bg-white/[0.05] hover:bg-white/[0.08] text-zinc-300 text-[13px] font-medium border border-white/[0.08] cursor-pointer transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onLaunchAgentPipeline(promptText);
              onClose();
            }}
            disabled={!promptText.trim()}
            className="h-8 px-4 rounded-lg bg-[#00f2ff] hover:bg-cyan-300 text-[#042f2e] font-bold text-[13px] flex items-center gap-1.5 cursor-pointer shadow-[0_0_12px_rgba(0,242,255,0.25)] disabled:opacity-50 transition-all"
          >
            <Zap size={14} fill="currentColor" />
            <span>Synthesize with 4 Agents</span>
          </button>
        </div>
      </div>
    </div>
  );
};
