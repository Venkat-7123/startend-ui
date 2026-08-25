import React from 'react';
import { User, X } from 'lucide-react';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  userEmail: string;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  onClose,
  userEmail,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 select-none animate-fade-in font-sans">
      <div className="w-full max-w-md bg-[#121217] border border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-scale-up">
        {/* Header */}
        <div className="h-12 border-b border-white/[0.08] px-5 flex items-center justify-between bg-[#16161f]">
          <div className="flex items-center gap-2.5">
            <User size={18} className="text-[#00f2ff]" />
            <span className="text-[15px] font-bold text-white font-sans">
              Developer Account &amp; Quotas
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
        <div className="p-6 space-y-4 text-xs bg-[#0b0b0e] font-sans">
          {/* User info */}
          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#14141c] border border-white/[0.08]">
            <div className="w-10 h-10 rounded-full bg-cyan-400/15 text-[#00f2ff] border border-cyan-400/30 flex items-center justify-center font-bold text-sm">
              {userEmail.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-semibold text-white truncate text-[13px] font-sans">{userEmail}</div>
              <div className="text-[11px] text-cyan-300 font-sans">
                Plan: Pro AI Swarm Suite (Active)
              </div>
            </div>
          </div>

          {/* Quota usage */}
          <div className="space-y-2">
            <div className="text-[10px] font-sans font-bold text-zinc-500 uppercase tracking-wider">
              Resource Utilization
            </div>

            <div className="p-4 bg-[#14141c] rounded-xl border border-white/[0.08] space-y-3 font-sans text-[11px]">
              <div>
                <div className="flex justify-between text-zinc-400 mb-1.5 font-mono">
                  <span>Gemini 2.5 Tokens</span>
                  <span className="text-cyan-300 font-bold">34,200 / 1,000,000</span>
                </div>
                <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                  <div className="h-full bg-[#00f2ff] w-[3.4%] rounded-full shadow-[0_0_8px_rgba(0,242,255,0.4)]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-zinc-400 mb-1.5 font-mono">
                  <span>Cloud Run Containers</span>
                  <span className="text-zinc-200 font-bold">1 Active / 10 Max</span>
                </div>
                <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                  <div className="h-full bg-zinc-300 w-[10%] rounded-full" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-zinc-400 font-mono">
                  <span>Live WebSocket Bandwidth</span>
                  <span className="text-emerald-400 font-bold">99.98% Latency &lt; 12ms</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="h-12 border-t border-white/[0.08] px-5 flex items-center justify-end bg-[#16161f]">
          <button
            onClick={onClose}
            className="h-8 px-4 rounded-lg bg-white/[0.05] hover:bg-white/[0.08] text-zinc-300 text-xs font-medium border border-white/[0.08] cursor-pointer transition-colors font-sans"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
