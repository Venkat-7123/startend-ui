import React, { useState } from 'react';
import { Settings, X } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [theme, setTheme] = useState('modern-noir');
  const [model, setModel] = useState('gemini-2.5-flash');
  const [autoSyncAST, setAutoSyncAST] = useState(true);
  const [fontSize, setFontSize] = useState('13px');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 select-none font-sans animate-fade-in">
      <div className="w-full max-w-xl bg-[#121217] border border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-scale-up">
        {/* Header */}
        <div className="h-12 border-b border-white/[0.08] px-5 flex items-center justify-between bg-[#16161f]">
          <div className="flex items-center gap-2.5">
            <Settings size={18} className="text-[#00f2ff]" />
            <span className="text-[15px] font-semibold text-white">
              Startend IDE Settings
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
        <div className="p-6 space-y-4 text-[13px] bg-[#0b0b0e]">
          {/* Theme */}
          <div className="space-y-1.5">
            <label className="text-[12px] font-medium text-zinc-300 block">Design System Theme</label>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="w-full h-9 bg-[#14141c] border border-white/[0.1] text-white px-3 text-[13px] rounded-xl outline-none cursor-pointer focus:border-[#00f2ff] transition-colors"
            >
              <option value="modern-noir">Modern Noir (Electric Cyan &amp; Soft Iris - Default)</option>
              <option value="cyber-midnight">Cyber Midnight (Cyan &amp; Deep Violet)</option>
              <option value="pure-carbon">Pure Carbon (High Contrast Monochromatic)</option>
            </select>
          </div>

          {/* AI Model */}
          <div className="space-y-1.5">
            <label className="text-[12px] font-medium text-zinc-300 block">Agent Swarm Engine</label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full h-9 bg-[#14141c] border border-white/[0.1] text-white px-3 text-[13px] rounded-xl outline-none cursor-pointer focus:border-[#00f2ff] transition-colors"
            >
              <option value="gemini-2.5-flash">Gemini 2.5 Flash (Ultra-Low Latency, High Concurrency)</option>
              <option value="gemini-2.5-pro">Gemini 2.5 Pro (Deep Architectural Reasoning)</option>
            </select>
          </div>

          {/* Editor Font Size */}
          <div className="space-y-1.5">
            <label className="text-[12px] font-medium text-zinc-300 block">Editor Code Size (JetBrains Mono)</label>
            <div className="flex gap-2">
              {['12px', '13px', '14px', '15px'].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setFontSize(size)}
                  className={`flex-1 h-8 rounded-lg border text-center font-mono text-[12px] transition-all cursor-pointer ${
                    fontSize === size
                      ? 'border-cyan-400/50 bg-cyan-400/10 text-[#00f2ff] font-bold shadow-[0_0_8px_rgba(0,242,255,0.2)]'
                      : 'border-white/[0.08] bg-[#14141c] text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Live Sync AST toggle */}
          <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
            <div>
              <div className="text-[13px] font-medium text-white">Live UI-to-Code Bi-directional Sync</div>
              <div className="text-[11px] text-zinc-400">
                Instantly reflect changes made on UI Design Agent canvas into React code AST.
              </div>
            </div>
            <input
              type="checkbox"
              checked={autoSyncAST}
              onChange={(e) => setAutoSyncAST(e.target.checked)}
              className="w-4 h-4 accent-[#00f2ff] cursor-pointer"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="h-12 border-t border-white/[0.08] px-5 flex items-center justify-end gap-2.5 bg-[#16161f]">
          <button
            onClick={onClose}
            className="h-8 px-4 rounded-lg bg-[#00f2ff] hover:bg-cyan-300 text-[#042f2e] text-[13px] font-bold transition-all cursor-pointer shadow-[0_0_12px_rgba(0,242,255,0.25)]"
          >
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
};
