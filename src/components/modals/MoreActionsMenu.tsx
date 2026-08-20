import React from 'react';
import {
  Code2,
  Camera,
  History,
  Map as MapIcon,
  WrapText,
  Settings,
} from 'lucide-react';

interface MoreActionsMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onFormatCode: () => void;
  onToggleMinimap: () => void;
  isMinimapEnabled: boolean;
  onToggleWordWrap: () => void;
  isWordWrapEnabled: boolean;
  onOpenSettings: () => void;
  onOpenVersionHistory: () => void;
  onTakeSnapshot: () => void;
}

export const MoreActionsMenu: React.FC<MoreActionsMenuProps> = ({
  isOpen,
  onClose,
  onFormatCode,
  onToggleMinimap,
  isMinimapEnabled,
  onToggleWordWrap,
  isWordWrapEnabled,
  onOpenSettings,
  onOpenVersionHistory,
  onTakeSnapshot,
}) => {
  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="absolute right-20 top-14 w-64 bg-[#121217] border border-white/[0.1] rounded-2xl shadow-2xl z-50 overflow-hidden select-none py-1.5 text-[13px] font-sans animate-scale-up divide-y divide-white/[0.04]">
        <div className="py-1">
          <button
            onClick={() => {
              onFormatCode();
              onClose();
            }}
            className="w-full px-3.5 py-2 text-left hover:bg-white/[0.06] text-zinc-300 hover:text-white flex items-center justify-between cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Code2 size={15} className="text-[#00f2ff]" />
              <span>Format Document</span>
            </div>
            <kbd className="text-[10px] font-mono text-zinc-500 bg-white/[0.04] px-1.5 py-0.5 rounded border border-white/[0.06]">⇧⌥F</kbd>
          </button>

          <button
            onClick={() => {
              onTakeSnapshot();
              onClose();
            }}
            className="w-full px-3.5 py-2 text-left hover:bg-white/[0.06] text-zinc-300 hover:text-white flex items-center justify-between cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Camera size={15} className="text-[#00f2ff]" />
              <span>Take Workspace Snapshot</span>
            </div>
          </button>

          <button
            onClick={() => {
              onOpenVersionHistory();
              onClose();
            }}
            className="w-full px-3.5 py-2 text-left hover:bg-white/[0.06] text-zinc-300 hover:text-white flex items-center justify-between cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <History size={15} className="text-purple-400" />
              <span>Version History</span>
            </div>
          </button>
        </div>

        <div className="py-1">
          <button
            onClick={() => {
              onToggleMinimap();
              onClose();
            }}
            className="w-full px-3.5 py-2 text-left hover:bg-white/[0.06] text-zinc-300 hover:text-white flex items-center justify-between cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <MapIcon size={15} className="text-zinc-400" />
              <span>Minimap</span>
            </div>
            <span className="text-[11px] text-cyan-300 font-mono">
              {isMinimapEnabled ? 'ON' : 'OFF'}
            </span>
          </button>

          <button
            onClick={() => {
              onToggleWordWrap();
              onClose();
            }}
            className="w-full px-3.5 py-2 text-left hover:bg-white/[0.06] text-zinc-300 hover:text-white flex items-center justify-between cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <WrapText size={15} className="text-zinc-400" />
              <span>Word Wrap</span>
            </div>
            <span className="text-[11px] text-cyan-300 font-mono">
              {isWordWrapEnabled ? 'ON' : 'OFF'}
            </span>
          </button>
        </div>

        <div className="py-1">
          <button
            onClick={() => {
              onOpenSettings();
              onClose();
            }}
            className="w-full px-3.5 py-2 text-left hover:bg-white/[0.06] text-zinc-300 hover:text-white flex items-center justify-between cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Settings size={15} className="text-zinc-400" />
              <span>Settings</span>
            </div>
            <kbd className="text-[10px] font-mono text-zinc-500 bg-white/[0.04] px-1.5 py-0.5 rounded border border-white/[0.06]">⌘,</kbd>
          </button>
        </div>
      </div>
    </>
  );
};
