import React, { useState } from 'react';
import {
  Monitor,
  Terminal,
  Radio,
  Boxes,
  Smartphone,
  Tablet,
  Laptop,
  Lock,
  RotateCw,
  Sparkles,
  Layers,
  Code2,
  Image as ImageIcon,
} from 'lucide-react';

interface OutputRuntimeViewProps {
  onOpenDeployModal: () => void;
}

export const OutputRuntimeView: React.FC<OutputRuntimeViewProps> = ({
  onOpenDeployModal,
}) => {
  const [activeOutputTab, setActiveOutputTab] = useState<'preview' | 'terminal' | 'network' | 'build'>('preview');
  const [deviceFrame, setDeviceFrame] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'Startend Runtime v2.5.0 initialized on port 3000',
    'Local:   http://localhost:3000/',
    'Network: http://192.168.1.42:3000/',
    'ready in 142 ms.',
    '[Agent Coordinator] All 4 agents connected via WebSocket IPC.',
    '✓ Compiled successfully with zero diagnostic errors.',
  ]);

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;

    const cmd = terminalInput.trim();
    const newLogs = [...terminalLogs, `$ ${cmd}`];

    if (cmd === 'clear') {
      setTerminalLogs([]);
      setTerminalInput('');
      return;
    } else if (cmd === 'help') {
      newLogs.push(
        'Available commands:',
        '  npm run build    - Bundle applet for production',
        '  git status       - Check working tree status',
        '  agent run        - Trigger all 4 agents pipeline',
        '  deploy           - Open Cloud Run deployment flow',
        '  clear            - Clear terminal buffer'
      );
    } else if (cmd.includes('build')) {
      newLogs.push(
        'vite v6.2.3 building for production...',
        '✓ 42 modules transformed.',
        'dist/index.html                   0.82 kB │ gzip:  0.41 kB',
        'dist/assets/index-D84a.css        4.12 kB │ gzip:  1.34 kB',
        'dist/assets/index-B7f9.js       184.20 kB │ gzip: 56.40 kB',
        '✓ built in 380ms'
      );
    } else if (cmd.includes('deploy')) {
      onOpenDeployModal();
      newLogs.push('Initiating deployment modal...');
    } else if (cmd.includes('git')) {
      newLogs.push(
        'On branch main',
        'Your branch is up to date with origin/main.',
        'Changes to be committed: (none)',
        'nothing to commit, working tree clean'
      );
    } else {
      newLogs.push(`Command executed: ${cmd} (exit 0)`);
    }

    setTerminalLogs(newLogs);
    setTerminalInput('');
  };

  const executeQuickCommand = (cmd: string) => {
    setTerminalInput(cmd);
    setTimeout(() => {
      const newLogs = [...terminalLogs, `$ ${cmd}`];
      if (cmd === 'clear') {
        setTerminalLogs([]);
      } else if (cmd.includes('build')) {
        newLogs.push(
          'vite v6.2.3 building for production...',
          '✓ 42 modules transformed.',
          'dist/index.html                   0.82 kB │ gzip:  0.41 kB',
          'dist/assets/index-D84a.css        4.12 kB │ gzip:  1.34 kB',
          'dist/assets/index-B7f9.js       184.20 kB │ gzip: 56.40 kB',
          '✓ built in 380ms'
        );
        setTerminalLogs(newLogs);
      } else if (cmd === 'deploy') {
        onOpenDeployModal();
        newLogs.push('Initiating deployment modal...');
        setTerminalLogs(newLogs);
      } else {
        newLogs.push(`Command executed: ${cmd} (exit 0)`);
        setTerminalLogs(newLogs);
      }
      setTerminalInput('');
    }, 100);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#09090c] overflow-hidden select-none font-sans">
      {/* Top Output Sub-Bar */}
      <div className="h-9 border-b border-white/[0.08] bg-[#0f0f14] px-4 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-1.5 bg-[#141419] p-0.5 rounded-lg border border-white/[0.06]">
          <button
            onClick={() => setActiveOutputTab('preview')}
            className={`h-6 px-3 text-[11px] font-medium rounded-md flex items-center gap-1.5 transition-all cursor-pointer ${
              activeOutputTab === 'preview'
                ? 'bg-[#22222b] text-[#00f2ff] font-semibold border border-cyan-400/20 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Monitor size={13} strokeWidth={2} />
            <span>Live Preview</span>
          </button>
          <button
            onClick={() => setActiveOutputTab('terminal')}
            className={`h-6 px-3 text-[11px] font-medium rounded-md flex items-center gap-1.5 transition-all cursor-pointer ${
              activeOutputTab === 'terminal'
                ? 'bg-[#22222b] text-[#00f2ff] font-semibold border border-cyan-400/20 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Terminal size={13} strokeWidth={2} />
            <span>Terminal</span>
          </button>
          <button
            onClick={() => setActiveOutputTab('network')}
            className={`h-6 px-3 text-[11px] font-medium rounded-md flex items-center gap-1.5 transition-all cursor-pointer ${
              activeOutputTab === 'network'
                ? 'bg-[#22222b] text-[#00f2ff] font-semibold border border-cyan-400/20 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Radio size={13} strokeWidth={2} />
            <span>Network</span>
          </button>
          <button
            onClick={() => setActiveOutputTab('build')}
            className={`h-6 px-3 text-[11px] font-medium rounded-md flex items-center gap-1.5 transition-all cursor-pointer ${
              activeOutputTab === 'build'
                ? 'bg-[#22222b] text-[#00f2ff] font-semibold border border-cyan-400/20 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Boxes size={13} strokeWidth={2} />
            <span>Build Logs</span>
          </button>
        </div>

        {/* Viewport device toggles */}
        {activeOutputTab === 'preview' && (
          <div className="flex items-center gap-1 bg-[#141419] p-0.5 rounded-lg border border-white/[0.06]">
            <button
              onClick={() => setDeviceFrame('desktop')}
              className={`w-7 h-6 flex items-center justify-center rounded-md cursor-pointer transition-all ${
                deviceFrame === 'desktop' ? 'bg-[#22222b] text-[#00f2ff]' : 'text-zinc-400 hover:text-zinc-200'
              }`}
              title="Desktop Viewport"
            >
              <Laptop size={13} />
            </button>
            <button
              onClick={() => setDeviceFrame('tablet')}
              className={`w-7 h-6 flex items-center justify-center rounded-md cursor-pointer transition-all ${
                deviceFrame === 'tablet' ? 'bg-[#22222b] text-[#00f2ff]' : 'text-zinc-400 hover:text-zinc-200'
              }`}
              title="Tablet Viewport (768px)"
            >
              <Tablet size={13} />
            </button>
            <button
              onClick={() => setDeviceFrame('mobile')}
              className={`w-7 h-6 flex items-center justify-center rounded-md cursor-pointer transition-all ${
                deviceFrame === 'mobile' ? 'bg-[#22222b] text-[#00f2ff]' : 'text-zinc-400 hover:text-zinc-200'
              }`}
              title="Mobile Viewport (390px)"
            >
              <Smartphone size={13} />
            </button>
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden flex flex-col p-4 bg-[#09090c]">
        {activeOutputTab === 'preview' && (
          <div className="flex-1 flex flex-col items-center justify-center overflow-auto bg-[#0b0b0e] rounded-2xl border border-white/[0.08] p-4 relative canvas-grid">
            <div
              className={`bg-[#111116] border border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden flex flex-col transition-all duration-300 ${
                deviceFrame === 'desktop'
                  ? 'w-full h-full max-w-5xl'
                  : deviceFrame === 'tablet'
                  ? 'w-[768px] h-full'
                  : 'w-[390px] h-[720px]'
              }`}
            >
              {/* Browser mockup bar */}
              <div className="h-9 bg-[#16161f] border-b border-white/[0.08] px-3.5 flex items-center justify-between text-[12px] text-zinc-400">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <div className="bg-[#0b0b0e] px-4 py-0.5 rounded-full text-[11px] font-mono text-cyan-300 border border-white/[0.08] flex items-center gap-1.5 shadow-inner">
                  <Lock size={11} className="text-emerald-400" />
                  <span>https://zen-gallery.startend.app/</span>
                </div>
                <button className="hover:text-white transition-colors cursor-pointer" title="Refresh Preview">
                  <RotateCw size={13} />
                </button>
              </div>

              {/* Rendered Live App Simulation */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 text-white bg-[#0b0b0e]">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                  <div>
                    <h2 className="text-[20px] font-bold text-white tracking-tight">
                      Zen Gallery &amp; Studio
                    </h2>
                    <p className="text-[12px] text-zinc-400 mt-0.5">Rendered live via Startend Multi-Agent AST Pipeline</p>
                  </div>
                  <button className="h-8 px-4 rounded-lg bg-[#00f2ff] text-[#042f2e] text-[12px] font-bold hover:bg-cyan-300 transition-all cursor-pointer shadow-[0_0_12px_rgba(0,242,255,0.25)]">
                    Explore Works
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="border border-white/[0.08] rounded-xl bg-[#121218] p-5 space-y-3 hover:border-cyan-400/40 transition-all group">
                    <div className="h-28 bg-[#181822] rounded-lg flex items-center justify-center text-zinc-500 group-hover:text-cyan-400 transition-colors">
                      <ImageIcon size={28} />
                    </div>
                    <h3 className="text-[14px] font-semibold text-white">Atmospheric Noir</h3>
                    <p className="text-[12px] text-zinc-400 leading-relaxed">Dynamic WebGL shader landscape generator.</p>
                  </div>
                  <div className="border border-white/[0.08] rounded-xl bg-[#121218] p-5 space-y-3 hover:border-purple-400/40 transition-all group">
                    <div className="h-28 bg-[#181822] rounded-lg flex items-center justify-center text-zinc-500 group-hover:text-purple-400 transition-colors">
                      <Sparkles size={28} />
                    </div>
                    <h3 className="text-[14px] font-semibold text-white">Vector Fluidity</h3>
                    <p className="text-[12px] text-zinc-400 leading-relaxed">Autonomous generative topology math.</p>
                  </div>
                  <div className="border border-white/[0.08] rounded-xl bg-[#121218] p-5 space-y-3 hover:border-cyan-400/40 transition-all group">
                    <div className="h-28 bg-[#181822] rounded-lg flex items-center justify-center text-zinc-500 group-hover:text-cyan-300 transition-colors">
                      <Terminal size={28} />
                    </div>
                    <h3 className="text-[14px] font-semibold text-white">Quantum Node API</h3>
                    <p className="text-[12px] text-zinc-400 leading-relaxed">Low-latency bi-directional sync engine.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Terminal Tab */}
        {activeOutputTab === 'terminal' && (
          <div className="flex-1 flex flex-col bg-[#0b0b0e] rounded-2xl border border-white/[0.08] overflow-hidden shadow-2xl">
            {/* Terminal Header with quick action buttons */}
            <div className="h-8 bg-[#14141c] border-b border-white/[0.06] px-3 flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>bash &bull; node v22.14.0</span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => executeQuickCommand('npm run build')}
                  className="px-2 py-0.5 rounded bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 text-[10px] cursor-pointer"
                >
                  build
                </button>
                <button
                  onClick={() => executeQuickCommand('git status')}
                  className="px-2 py-0.5 rounded bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 text-[10px] cursor-pointer"
                >
                  git status
                </button>
                <button
                  onClick={() => executeQuickCommand('clear')}
                  className="px-2 py-0.5 rounded bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 text-[10px] cursor-pointer"
                >
                  clear
                </button>
              </div>
            </div>

            {/* Terminal Output */}
            <div className="flex-1 p-4 font-mono text-[12px] leading-relaxed text-zinc-200 overflow-y-auto space-y-1">
              {terminalLogs.map((line, idx) => (
                <div
                  key={idx}
                  className={
                    line.startsWith('$')
                      ? 'text-[#00f2ff] font-semibold'
                      : line.includes('error')
                      ? 'text-rose-400'
                      : line.startsWith('✓')
                      ? 'text-emerald-400 font-medium'
                      : 'text-zinc-400'
                  }
                >
                  {line}
                </div>
              ))}
            </div>

            {/* Terminal Input */}
            <form onSubmit={handleTerminalSubmit} className="h-10 border-t border-white/[0.08] bg-[#111116] px-3.5 flex items-center gap-2">
              <span className="text-[#00f2ff] font-mono text-[13px] font-bold">❯</span>
              <input
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                placeholder="Type 'help', 'npm run build', 'git status', 'deploy'..."
                className="flex-1 bg-transparent text-white font-mono text-[12px] outline-none"
              />
            </form>
          </div>
        )}

        {/* Network Tab */}
        {activeOutputTab === 'network' && (
          <div className="flex-1 bg-[#0b0b0e] rounded-2xl border border-white/[0.08] p-5 overflow-y-auto font-mono text-[12px] leading-relaxed space-y-3">
            <div className="text-zinc-300 font-semibold pb-2 border-b border-white/[0.08] flex items-center justify-between">
              <span>Active WebSocket &amp; HTTP Interceptors</span>
              <span className="text-[10px] font-mono text-emerald-400">STATUS 200 OK</span>
            </div>
            <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06] text-[#00f2ff] flex justify-between items-center">
              <span>WS /agent/stream/v1</span>
              <span className="text-emerald-400 font-bold">CONNECTED (12ms)</span>
            </div>
            <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06] text-white flex justify-between items-center">
              <span>GET /api/v2/reference</span>
              <span className="text-zinc-400">200 OK (38ms)</span>
            </div>
            <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06] text-purple-300 flex justify-between items-center">
              <span>POST /api/models/v4/plan</span>
              <span className="text-zinc-400">200 OK (112ms)</span>
            </div>
          </div>
        )}

        {/* Build Tab */}
        {activeOutputTab === 'build' && (
          <div className="flex-1 bg-[#0b0b0e] rounded-2xl border border-white/[0.08] p-5 overflow-y-auto font-mono text-[12px] leading-relaxed space-y-2.5 text-zinc-400">
            <div className="text-[#00f2ff] font-bold text-[13px]">=== Production Build Diagnostics ===</div>
            <div>[TypeScript] 0 errors, 0 warnings (100% strict adherence)</div>
            <div>[Tailwind CSS] JIT engine optimized 52 utility classes</div>
            <div>[Bundler] Output target: ES2022 Bundler standard</div>
            <div className="text-emerald-400 font-bold pt-2">STATUS: Ready for one-click Cloud Run deployment.</div>
          </div>
        )}
      </div>
    </div>
  );
};
