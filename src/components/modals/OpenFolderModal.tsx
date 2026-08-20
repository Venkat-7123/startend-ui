import React, { useState } from 'react';
import { FolderOpen, Folder, X } from 'lucide-react';

interface OpenFolderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPath: (folderName: string, fullPath: string) => void;
}

export const OpenFolderModal: React.FC<OpenFolderModalProps> = ({
  isOpen,
  onClose,
  onSelectPath,
}) => {
  const [folderPath, setFolderPath] = useState('~/projects/frontend/zen-gallery-app');

  const presetFolders = [
    { name: 'zen-gallery-app', path: '~/projects/frontend/zen-gallery-app' },
    { name: 'startend-ui-core', path: '~/projects/libraries/startend-ui-core' },
    { name: 'api-gateway-service', path: '~/projects/backend/api-gateway-service' },
    { name: 'ai-vision-studio', path: '~/projects/experimental/ai-vision-studio' },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 select-none animate-fade-in font-sans">
      <div className="w-full max-w-lg bg-[#121217] border border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-scale-up">
        {/* Header */}
        <div className="h-12 border-b border-white/[0.08] px-5 flex items-center justify-between bg-[#16161f]">
          <div className="flex items-center gap-2.5">
            <FolderOpen size={18} className="text-[#00f2ff]" />
            <span className="text-[15px] font-bold text-white">
              Open Workspace Directory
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
          <div className="space-y-1.5">
            <label className="text-zinc-300 font-medium text-[12px]">Directory Path</label>
            <input
              type="text"
              value={folderPath}
              onChange={(e) => setFolderPath(e.target.value)}
              className="w-full bg-[#14141c] border border-white/[0.1] focus:border-[#00f2ff] text-white px-3 py-2 rounded-xl outline-none font-mono text-[13px] shadow-inner"
              autoFocus
            />
          </div>

          <div className="space-y-2">
            <div className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-wider">
              Recent Local Workspaces
            </div>
            <div className="divide-y divide-white/[0.06] border border-white/[0.08] rounded-xl bg-[#14141c] overflow-hidden">
              {presetFolders.map((pf) => (
                <button
                  key={pf.path}
                  onClick={() => {
                    onSelectPath(pf.name, pf.path);
                    onClose();
                  }}
                  className="w-full p-3 flex items-center justify-between text-left hover:bg-white/[0.04] transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-2.5">
                    <Folder size={15} className="text-[#00f2ff]" />
                    <span className="text-white font-medium text-[13px] group-hover:text-cyan-300 transition-colors">{pf.name}</span>
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500">
                    {pf.path}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="h-12 border-t border-white/[0.08] px-5 flex items-center justify-end gap-2.5 bg-[#16161f]">
          <button
            onClick={onClose}
            className="h-8 px-4 rounded-lg bg-white/[0.05] hover:bg-white/[0.08] text-zinc-300 text-xs font-medium border border-white/[0.08] cursor-pointer transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              const name = folderPath.split('/').pop() || 'custom-workspace';
              onSelectPath(name, folderPath);
              onClose();
            }}
            disabled={!folderPath.trim()}
            className="h-8 px-4 rounded-lg bg-[#00f2ff] hover:bg-cyan-300 text-[#042f2e] font-bold text-xs cursor-pointer shadow-[0_0_12px_rgba(0,242,255,0.25)] transition-all"
          >
            Open Folder
          </button>
        </div>
      </div>
    </div>
  );
};
