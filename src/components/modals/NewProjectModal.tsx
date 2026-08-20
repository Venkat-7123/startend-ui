import React, { useState } from 'react';
import { PlusSquare, X, Check, Code2, Layers, Server, FileCode } from 'lucide-react';

interface NewProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateProject: (name: string, template: string) => void;
}

export const NewProjectModal: React.FC<NewProjectModalProps> = ({
  isOpen,
  onClose,
  onCreateProject,
}) => {
  const [projectName, setProjectName] = useState('hyper-dashboard-v2');
  const [selectedTemplate, setSelectedTemplate] = useState('react-vite');

  if (!isOpen) return null;

  const templates = [
    {
      id: 'react-vite',
      name: 'React 19 + Vite + Tailwind v4',
      tag: 'Recommended',
      desc: 'Precision Intelligence starter with fast HMR and modular components',
      icon: Code2,
    },
    {
      id: 'nextjs-app',
      name: 'Next.js 15 App Router',
      tag: 'Fullstack',
      desc: 'Server components, edge rendering, and API proxy routing',
      icon: Layers,
    },
    {
      id: 'node-microservice',
      name: 'Fastify / Node API Microservice',
      tag: 'Backend',
      desc: 'High-throughput REST and WebSocket server with OpenAPI schema',
      icon: Server,
    },
    {
      id: 'blank-canvas',
      name: 'Blank Clean Slate',
      tag: 'Minimal',
      desc: 'Clean zero-dependency project container with custom config',
      icon: FileCode,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 select-none font-sans animate-fade-in">
      <div className="w-full max-w-xl bg-[#121217] border border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-scale-up">
        {/* Header */}
        <div className="h-12 border-b border-white/[0.08] px-5 flex items-center justify-between bg-[#16161f]">
          <div className="flex items-center gap-2.5">
            <PlusSquare size={18} className="text-[#00f2ff]" />
            <span className="text-[15px] font-bold text-white">
              Create New Project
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
        <div className="p-6 space-y-5 text-xs bg-[#0b0b0e]">
          <div className="space-y-1.5">
            <label className="text-zinc-300 font-medium text-[12px]">Project Identifier</label>
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="w-full bg-[#14141c] border border-white/[0.1] focus:border-[#00f2ff] text-white px-3 py-2 rounded-xl outline-none font-mono text-[13px] shadow-inner"
            />
          </div>

          <div className="space-y-2">
            <label className="text-zinc-300 font-medium text-[12px]">Choose Template / Architecture</label>
            <div className="grid grid-cols-1 gap-2.5">
              {templates.map((tpl) => {
                const IconComponent = tpl.icon;
                return (
                  <div
                    key={tpl.id}
                    onClick={() => setSelectedTemplate(tpl.id)}
                    className={`p-3.5 rounded-xl border transition-colors cursor-pointer flex items-start justify-between ${
                      selectedTemplate === tpl.id
                        ? 'border-white/[0.3] bg-white/[0.08]'
                        : 'border-white/[0.08] bg-[#14141c] hover:border-white/[0.2] hover:bg-[#181822]'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <IconComponent
                        size={18}
                        className={`mt-0.5 ${
                          selectedTemplate === tpl.id ? 'text-zinc-200' : 'text-zinc-500'
                        }`}
                      />
                      <div className="space-y-0.5">
                        <div className="font-semibold text-white flex items-center gap-2 text-[13px]">
                          <span>{tpl.name}</span>
                          <span className="text-[10px] font-mono bg-white/[0.06] text-zinc-300 px-2 py-0.2 rounded-full border border-white/[0.08]">
                            {tpl.tag}
                          </span>
                        </div>
                        <p className="text-[12px] text-zinc-400">{tpl.desc}</p>
                      </div>
                    </div>
                    {selectedTemplate === tpl.id && (
                      <Check size={16} className="text-zinc-200" />
                    )}
                  </div>
                );
              })}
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
              onCreateProject(projectName, selectedTemplate);
              onClose();
            }}
            disabled={!projectName.trim()}
            className="h-8 px-4 rounded-lg bg-[#00f2ff] hover:bg-cyan-300 text-[#042f2e] font-bold text-xs cursor-pointer shadow-[0_0_12px_rgba(0,242,255,0.25)] disabled:opacity-40 transition-all"
          >
            Initialize Project
          </button>
        </div>
      </div>
    </div>
  );
};
