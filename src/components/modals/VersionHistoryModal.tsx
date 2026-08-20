import React, { useState } from 'react';
import { History, X, GitCommit, RotateCcw } from 'lucide-react';

export interface SnapshotItem {
  id: string;
  name: string;
  timestamp: string;
  description: string;
  author: string;
}

interface VersionHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  snapshots: SnapshotItem[];
  onRestoreSnapshot: (snapshot: SnapshotItem) => void;
  onTakeSnapshot: (name: string) => void;
}

export const VersionHistoryModal: React.FC<VersionHistoryModalProps> = ({
  isOpen,
  onClose,
  snapshots,
  onRestoreSnapshot,
  onTakeSnapshot,
}) => {
  const [newSnapshotName, setNewSnapshotName] = useState('');
  const [selectedSnapshot, setSelectedSnapshot] = useState<SnapshotItem | null>(
    snapshots[0] || null
  );

  if (!isOpen) return null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSnapshotName.trim()) return;
    onTakeSnapshot(newSnapshotName.trim());
    setNewSnapshotName('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 select-none animate-fade-in font-sans">
      <div className="w-full max-w-2xl bg-[#121217] border border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] animate-scale-up">
        {/* Header */}
        <div className="h-12 border-b border-white/[0.08] px-5 flex items-center justify-between bg-[#16161f] flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <History size={18} className="text-[#00f2ff]" />
            <span className="text-[15px] font-bold text-white">
              Workspace Version History &amp; Snapshots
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
        <div className="p-6 flex-1 overflow-y-auto space-y-4 text-xs bg-[#0b0b0e]">
          {/* Create new snapshot form */}
          <form onSubmit={handleCreate} className="flex gap-2.5">
            <input
              type="text"
              value={newSnapshotName}
              onChange={(e) => setNewSnapshotName(e.target.value)}
              placeholder="Create checkpoint tag (e.g. Added AI routing handler)..."
              className="flex-1 bg-[#14141c] border border-white/[0.1] focus:border-[#00f2ff] text-white px-3 py-2 rounded-xl outline-none font-mono text-[12px] shadow-inner"
            />
            <button
              type="submit"
              disabled={!newSnapshotName.trim()}
              className="px-4 py-2 bg-[#00f2ff] hover:bg-cyan-300 text-[#042f2e] font-bold rounded-xl cursor-pointer transition-all disabled:opacity-40 whitespace-nowrap shadow-[0_0_12px_rgba(0,242,255,0.25)]"
            >
              Take Snapshot
            </button>
          </form>

          {/* List of snapshots */}
          <div className="space-y-2">
            <div className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-wider">
              Timeline Checkpoints ({snapshots.length})
            </div>

            <div className="divide-y divide-white/[0.06] border border-white/[0.08] rounded-xl bg-[#14141c] overflow-hidden">
              {snapshots.map((item) => {
                const isSelected = selectedSnapshot?.id === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedSnapshot(item)}
                    className={`p-3.5 flex items-center justify-between transition-colors cursor-pointer ${
                      isSelected ? 'bg-white/[0.08]' : 'hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <GitCommit size={16} className="text-zinc-400 mt-0.5 flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="font-semibold text-white truncate text-[13px]">{item.name}</div>
                        <div className="text-zinc-500 text-[11px] font-mono">
                          {item.timestamp} &bull; {item.author}
                        </div>
                        <div className="text-zinc-400 text-[11px] mt-0.5 truncate">
                          {item.description}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRestoreSnapshot(item);
                        onClose();
                      }}
                      className="px-3 py-1.5 bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.08] hover:border-cyan-400 text-cyan-300 rounded-lg text-[11px] font-medium font-mono flex items-center gap-1.5 cursor-pointer transition-all flex-shrink-0 ml-3 shadow-sm"
                    >
                      <RotateCcw size={12} />
                      <span>Restore</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="h-12 border-t border-white/[0.08] px-5 flex items-center justify-end bg-[#16161f] flex-shrink-0">
          <button
            onClick={onClose}
            className="h-8 px-4 rounded-lg bg-white/[0.05] hover:bg-white/[0.08] text-zinc-300 text-xs font-medium border border-white/[0.08] cursor-pointer transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
