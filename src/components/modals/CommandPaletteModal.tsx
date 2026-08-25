import React, { useState, useEffect } from 'react';
import { NavigationTab, FileNode } from '../../types';
import { Search, Folder, Brush, Activity, Terminal, Rocket, FileCode } from 'lucide-react';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTab: (tab: NavigationTab) => void;
  onOpenFile: (file: FileNode) => void;
  files: FileNode[];
  onTriggerDeploy: () => void;
}

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  isOpen,
  onClose,
  onSelectTab,
  onOpenFile,
  files,
  onTriggerDeploy,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const flattenFiles = (nodeList: FileNode[]): FileNode[] => {
    let result: FileNode[] = [];
    for (const node of nodeList) {
      if (!node.isFolder) {
        result.push(node);
      }
      if (node.children) {
        result = result.concat(flattenFiles(node.children));
      }
    }
    return result;
  };

  const allFiles = flattenFiles(files);

  const commandItems = [
    {
      id: 'view-explorer',
      title: 'Go to Explorer & Code Editor',
      category: 'Navigation',
      icon: Folder,
      action: () => {
        onSelectTab('explorer');
        onClose();
      },
    },
    {
      id: 'view-editor',
      title: 'Go to UI Design & React Split Editor',
      category: 'Navigation',
      icon: Brush,
      action: () => {
        onSelectTab('editor');
        onClose();
      },
    },
    {
      id: 'view-research',
      title: 'Go to Swarm Activity & Validation Logs',
      category: 'Navigation',
      icon: Activity,
      action: () => {
        onSelectTab('research');
        onClose();
      },
    },
    {
      id: 'view-output',
      title: 'Go to Live Output & Terminal Sandbox',
      category: 'Navigation',
      icon: Terminal,
      action: () => {
        onSelectTab('output');
        onClose();
      },
    },
    {
      id: 'action-deploy',
      title: 'Deploy to Cloud Run Container',
      category: 'Actions',
      icon: Rocket,
      action: () => {
        onTriggerDeploy();
        onClose();
      },
    },
  ];

  const filteredCommands = commandItems.filter((c) =>
    c.title.toLowerCase().includes(query.toLowerCase())
  );

  const filteredFiles = allFiles.filter((f) =>
    f.name.toLowerCase().includes(query.toLowerCase()) ||
    f.path.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 bg-black/80 backdrop-blur-md p-4 animate-fade-in select-none font-sans">
      <div className="w-full max-w-xl bg-[#121217] border border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-scale-up">
        {/* Search input */}
        <div className="h-12 border-b border-white/[0.08] px-4 flex items-center gap-3 bg-[#16161f]">
          <Search size={17} className="text-[#00f2ff]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search files (e.g. App.tsx, deploy, editor)..."
            className="flex-1 bg-transparent text-white text-[13px] outline-none placeholder-zinc-500"
            autoFocus
          />
          <kbd className="text-[10px] font-mono bg-white/[0.06] text-zinc-400 px-2 py-0.5 rounded border border-white/[0.08]">
            ESC
          </kbd>
        </div>

        {/* List items */}
        <div className="max-h-80 overflow-y-auto p-2 text-[13px]">
          {filteredCommands.length > 0 && (
            <div className="py-1">
              <div className="text-[10px] font-mono font-bold text-zinc-500 uppercase px-3 py-1 tracking-wider">
                Commands
              </div>
              {filteredCommands.map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={item.action}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-white/[0.06] text-zinc-200 hover:text-white transition-all text-left cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <IconComponent
                        size={16}
                        className="text-[#00f2ff] group-hover:scale-110 transition-transform"
                      />
                      <span className="font-medium">{item.title}</span>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500 bg-white/[0.04] px-2 py-0.5 rounded-full border border-white/[0.06]">
                      {item.category}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {filteredFiles.length > 0 && (
            <div className="py-1">
              <div className="text-[10px] font-mono font-bold text-zinc-500 uppercase px-3 py-1 tracking-wider">
                Files
              </div>
              {filteredFiles.map((file) => (
                <button
                  key={file.id}
                  onClick={() => {
                    onOpenFile(file);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-white/[0.06] text-zinc-200 hover:text-white transition-all text-left cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <FileCode
                      size={16}
                      className="text-zinc-400 group-hover:text-cyan-300 group-hover:scale-110 transition-transform"
                    />
                    <span className="font-mono text-[12px]">{file.name}</span>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500">
                    {file.path}
                  </span>
                </button>
              ))}
            </div>
          )}

          {filteredCommands.length === 0 && filteredFiles.length === 0 && (
            <div className="p-8 text-center text-[13px] text-zinc-500">
              No matching commands or files found in workspace.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
