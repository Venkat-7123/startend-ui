import React, { useState } from 'react';
import {
  ArrowRight,
  Box,
  Github,
  Terminal,
} from 'lucide-react';

export interface RecentProject {
  id: string;
  name: string;
  path: string;
  iconColor: string; // 'cyan' | 'zinc' | 'purple'
}

interface WelcomeOriginViewProps {
  onSubmitPrompt: (prompt: string) => void;
  onSelectProject: (projectName: string, projectPath: string) => void;
  onImportGithub: () => void;
}

export const WelcomeOriginView: React.FC<WelcomeOriginViewProps> = ({
  onSubmitPrompt,
  onSelectProject,
  onImportGithub,
}) => {
  const [prompt, setPrompt] = useState('');

  const recentProjects: RecentProject[] = [
    {
      id: 'zen-gallery-app',
      name: 'zen-gallery-app',
      path: '~/projects/react/zen-gallery',
      iconColor: '#00f2ff',
    },
    {
      id: 'api-gateway-service',
      name: 'api-gateway-service',
      path: '~/go/src/gateway',
      iconColor: '#9ca3af',
    },
    {
      id: 'tailwind-theme-builder',
      name: 'tailwind-theme-builder',
      path: '~/workspace/tools/theme',
      iconColor: '#c084fc',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    onSubmitPrompt(prompt.trim());
  };

  return (
    <div className="relative min-h-screen w-full bg-[#0d0e12] flex flex-col items-center justify-center p-6 text-white select-none font-sans overflow-hidden">
      {/* Soft Ambient Radial Glow Behind Logo */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[480px] pointer-events-none opacity-40 blur-[100px]"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(168, 192, 255, 0.12) 0%, rgba(0, 242, 255, 0.08) 35%, rgba(192, 132, 252, 0.05) 60%, transparent 80%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[620px] flex flex-col items-center animate-fade-in space-y-6">
        {/* Glowing Brand Title */}
        <div className="relative text-center my-3">
          <div className="absolute inset-0 blur-2xl opacity-40 bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 pointer-events-none" />
          <h1 className="relative text-[52px] sm:text-[60px] font-semibold text-white tracking-tight leading-none drop-shadow-[0_4px_24px_rgba(255,255,255,0.15)]">
            Startend
          </h1>
        </div>

        {/* Prompt Input Form */}
        <form onSubmit={handleSubmit} className="w-full">
          <div className="relative w-full flex items-center bg-[#13141a]/90 border border-white/[0.12] rounded-xl px-3.5 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.5)] focus-within:border-white/[0.3] transition-all">
            <div className="flex items-center text-zinc-400 pl-1 pr-3">
              <Terminal size={17} strokeWidth={1.8} className="text-zinc-400" />
            </div>

            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your project goal or start with a prompt..."
              className="flex-1 bg-transparent text-[13px] font-mono text-zinc-100 placeholder:text-zinc-500 outline-none pr-3"
              autoFocus
            />

            <button
              type="submit"
              disabled={!prompt.trim()}
              className="w-8 h-8 rounded-lg bg-white/[0.06] hover:bg-white/[0.14] text-zinc-300 hover:text-white border border-white/[0.08] flex items-center justify-center cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              title="Launch prompt in IDE"
            >
              <ArrowRight size={15} strokeWidth={2} />
            </button>
          </div>
        </form>

        {/* GitHub Import Button */}
        <div className="flex justify-center -mt-1">
          <button
            type="button"
            onClick={onImportGithub}
            className="flex items-center gap-2 px-5 py-2 rounded-lg border border-white/[0.1] bg-[#14151c]/60 hover:bg-[#1a1c25] hover:border-white/[0.2] text-zinc-300 hover:text-white text-[12px] font-medium transition-colors cursor-pointer shadow-sm"
          >
            <Github size={15} />
            <span>Import from GitHub</span>
          </button>
        </div>

        {/* Recent Projects Section */}
        <div className="w-full pt-4 space-y-2.5">
          <div className="text-center text-[11px] font-mono font-medium tracking-[0.18em] text-zinc-500 uppercase">
            RECENT PROJECTS
          </div>

          <div className="w-full bg-[#121319]/70 border border-white/[0.09] rounded-xl overflow-hidden divide-y divide-white/[0.06] shadow-xl">
            {recentProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project.name, project.path)}
                className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-white/[0.04] transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex-shrink-0">
                    <Box
                      size={18}
                      strokeWidth={1.8}
                      style={{ color: project.iconColor }}
                    />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[13px] font-mono font-medium text-white group-hover:text-zinc-200 transition-colors truncate">
                      {project.name}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-500 truncate">
                      {project.path}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
