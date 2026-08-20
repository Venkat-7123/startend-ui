import React, { useState } from 'react';
import { Rocket, X, Check, ExternalLink } from 'lucide-react';

interface DeployModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DeployModal: React.FC<DeployModalProps> = ({ isOpen, onClose }) => {
  const [stage, setStage] = useState<'idle' | 'building' | 'deploying' | 'live'>('idle');
  const [logs, setLogs] = useState<string[]>([]);

  if (!isOpen) return null;

  const handleStartDeploy = () => {
    setStage('building');
    setLogs([
      'Step 1/3: Analyzing project tree and package dependencies...',
      'Step 1/3: Running type check & esbuild bundler...',
    ]);

    setTimeout(() => {
      setStage('deploying');
      setLogs((prev) => [
        ...prev,
        '✓ Type check passed (0 errors, 0 warnings)',
        'Step 2/3: Generating container image for Cloud Run asia-east1...',
        'Step 2/3: Applying SSL certificate and CDN edge routing...',
      ]);

      setTimeout(() => {
        setStage('live');
        setLogs((prev) => [
          ...prev,
          '✓ Container booted in 620ms.',
          '✓ Domain verified: https://zen-gallery.startend.app',
          'Status: 🟢 LIVE & HEALTHY',
        ]);
      }, 1400);
    }, 1100);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 select-none font-sans animate-fade-in">
      <div className="w-full max-w-lg bg-[#121217] border border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-scale-up">
        {/* Header */}
        <div className="h-12 border-b border-white/[0.08] px-5 flex items-center justify-between bg-[#16161f]">
          <div className="flex items-center gap-2.5">
            <Rocket size={18} className="text-[#00f2ff]" />
            <span className="text-[15px] font-bold text-white">
              Deploy to Production
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center text-zinc-400 hover:text-white rounded-md hover:bg-white/[0.08] cursor-pointer transition-colors"
          >
            <X size={15} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 text-xs bg-[#0b0b0e]">
          <div className="bg-[#14141c] border border-white/[0.08] rounded-xl p-3.5 space-y-2 font-mono text-[12px]">
            <div className="flex justify-between text-zinc-400">
              <span>Target Project:</span>
              <span className="text-white font-bold">zen-gallery-app</span>
            </div>
            <div className="flex justify-between text-zinc-400">
              <span>Cloud Target:</span>
              <span className="text-cyan-300">Cloud Run asia-east1 (Auto-scale)</span>
            </div>
            <div className="flex justify-between text-zinc-400">
              <span>Edge Security:</span>
              <span className="text-emerald-400 font-bold">Enforced TLS 1.3</span>
            </div>
          </div>

          {/* Deployment Logs */}
          {logs.length > 0 && (
            <div className="bg-[#0e0e14] border border-white/[0.06] rounded-xl p-3.5 font-mono text-[11px] space-y-1.5 max-h-40 overflow-y-auto">
              {logs.map((l, i) => (
                <div
                  key={i}
                  className={l.startsWith('✓') ? 'text-emerald-400' : 'text-zinc-300'}
                >
                  {l}
                </div>
              ))}
            </div>
          )}

          {stage === 'live' && (
            <div className="p-4 bg-cyan-500/10 border border-cyan-400/30 rounded-xl flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="text-[10px] font-bold text-[#00f2ff] uppercase font-mono">
                  Deployment Online
                </div>
                <div className="text-xs font-semibold text-white font-mono">
                  https://zen-gallery.startend.app
                </div>
              </div>
              <a
                href="#live"
                onClick={(e) => e.preventDefault()}
                className="px-3 py-1.5 rounded-lg bg-[#00f2ff] hover:bg-cyan-300 text-[#042f2e] font-bold text-xs shadow-md transition-all flex items-center gap-1"
              >
                <span>Visit URL</span>
                <ExternalLink size={12} />
              </a>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="h-12 border-t border-white/[0.08] px-5 flex items-center justify-end gap-2.5 bg-[#16161f]">
          <button
            onClick={onClose}
            className="h-8 px-4 rounded-lg bg-white/[0.05] hover:bg-white/[0.08] text-zinc-300 text-xs font-medium border border-white/[0.08] transition-colors cursor-pointer"
          >
            Close
          </button>
          {stage === 'idle' && (
            <button
              onClick={handleStartDeploy}
              className="h-8 px-4 rounded-lg bg-[#00f2ff] hover:bg-cyan-300 text-[#042f2e] font-bold text-xs cursor-pointer shadow-[0_0_12px_rgba(0,242,255,0.25)] transition-all"
            >
              Start Deployment
            </button>
          )}
          {stage === 'building' || stage === 'deploying' ? (
            <button
              disabled
              className="h-8 px-4 rounded-lg bg-[#00f2ff]/60 text-[#042f2e] font-bold text-xs flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-[#042f2e] animate-ping" />
              <span>Deploying Container...</span>
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
};
