import React, { useState } from 'react';
import { GitBranch, GitCommit, CheckCircle2, X } from 'lucide-react';

interface BranchSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentBranch: string;
  onSelectBranch: (branch: string) => void;
}

export const BranchSwitcherModal: React.FC<BranchSwitcherModalProps> = ({
  isOpen,
  onClose,
  currentBranch,
  onSelectBranch,
}) => {
  const [branches, setBranches] = useState<string[]>([
    'main',
    'feature/multi-agent-copilot',
    'refactor/monaco-theme',
    'staging-preview',
  ]);
  const [newBranchName, setNewBranchName] = useState('');

  if (!isOpen) return null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBranchName.trim()) return;
    const name = newBranchName.trim();
    if (!branches.includes(name)) {
      setBranches((prev) => [...prev, name]);
    }
    onSelectBranch(name);
    setNewBranchName('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 select-none animate-fade-in font-sans">
      <div className="w-full max-w-md bg-[#121217] border border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-scale-up">
        {/* Header */}
        <div className="h-12 border-b border-white/[0.08] px-5 flex items-center justify-between bg-[#16161f]">
          <div className="flex items-center gap-2.5">
            <GitBranch size={18} className="text-[#c084fc]" />
            <span className="text-[15px] font-bold text-white">
              Switch Git Branch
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
        <div className="p-6 space-y-4 text-xs bg-[#0b0b0e]">
          <form onSubmit={handleCreate} className="space-y-1.5">
            <label className="text-zinc-300 font-medium text-[12px]">Create or checkout branch</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newBranchName}
                onChange={(e) => setNewBranchName(e.target.value)}
                placeholder="branch-name"
                className="flex-1 bg-[#14141c] border border-white/[0.1] focus:border-[#00f2ff] text-white px-3 py-2 rounded-xl outline-none font-mono text-[12px]"
              />
              <button
                type="submit"
                disabled={!newBranchName.trim()}
                className="px-4 py-2 bg-[#00f2ff] hover:bg-cyan-300 text-[#042f2e] font-bold rounded-xl cursor-pointer disabled:opacity-40 transition-all"
              >
                Checkout
              </button>
            </div>
          </form>

          <div className="space-y-1.5">
            <div className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-wider">
              Existing Branches
            </div>
            <div className="divide-y divide-white/[0.06] border border-white/[0.08] rounded-xl bg-[#14141c] overflow-hidden">
              {branches.map((b) => {
                const isActive = b === currentBranch;
                return (
                  <button
                    key={b}
                    onClick={() => {
                      onSelectBranch(b);
                      onClose();
                    }}
                    className={`w-full p-3 flex items-center justify-between text-left font-mono text-[12px] transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-white/[0.08] text-white font-medium'
                        : 'text-zinc-300 hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {isActive ? (
                        <CheckCircle2 size={15} className="text-zinc-200" />
                      ) : (
                        <GitCommit size={15} className="text-zinc-500" />
                      )}
                      <span>{b}</span>
                    </div>
                    {isActive && (
                      <span className="text-[10px] bg-white/[0.08] text-zinc-300 px-2 py-0.5 rounded-full border border-white/[0.1]">
                        Current
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="h-12 border-t border-white/[0.08] px-5 flex items-center justify-end bg-[#16161f]">
          <button
            onClick={onClose}
            className="h-8 px-4 rounded-lg bg-white/[0.05] hover:bg-white/[0.08] text-zinc-300 text-xs font-medium border border-white/[0.08] cursor-pointer transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
