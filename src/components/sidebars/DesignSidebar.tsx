import React, { useState } from 'react';
import {
  Palette,
  X,
  Eye,
  PlusCircle,
  BarChart3,
  Table,
  ToggleLeft,
  LayoutTemplate,
  AppWindow,
  Terminal,
} from 'lucide-react';

interface DesignSidebarProps {
  onInsertComponent?: (componentName: string) => void;
  onOpenDesignLogs?: () => void;
  onClose: () => void;
}

interface ComponentItem {
  id: string;
  name: string;
  icon: React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>;
  category: string;
  description: string;
  previewType: 'card' | 'table' | 'button' | 'modal' | 'header';
}

export const DesignSidebar: React.FC<DesignSidebarProps> = ({
  onInsertComponent,
  onOpenDesignLogs,
  onClose,
}) => {
  const [selectedPreviewComponent, setSelectedPreviewComponent] = useState<ComponentItem | null>(null);

  const components: ComponentItem[] = [
    {
      id: 'comp-1',
      name: 'Dashboard Metric Card',
      icon: BarChart3,
      category: 'Layout',
      description: 'High-contrast stat card with trend indicator and sparkline graph',
      previewType: 'card',
    },
    {
      id: 'comp-2',
      name: 'Data Grid Table',
      icon: Table,
      category: 'Data',
      description: 'Tabular layout with sortable column headers and status indicators',
      previewType: 'table',
    },
    {
      id: 'comp-3',
      name: 'Primary Action Button',
      icon: ToggleLeft,
      category: 'Controls',
      description: 'Solid cyan accent button with hover states and focus ring',
      previewType: 'button',
    },
    {
      id: 'comp-4',
      name: 'Modal Dialog Overlay',
      icon: AppWindow,
      category: 'Overlays',
      description: 'Accessible modal dialog with frosted backdrop and action footer',
      previewType: 'modal',
    },
    {
      id: 'comp-5',
      name: 'Search Header Bar',
      icon: LayoutTemplate,
      category: 'Navigation',
      description: 'Streamlined top navigation header with search input and shortcut indicator',
      previewType: 'header',
    },
  ];

  const designTokens = [
    { label: 'Brand Cyan', hex: '#00f2ff', sample: 'bg-[#00f2ff]' },
    { label: 'Surface Black', hex: '#09090c', sample: 'bg-[#09090c]' },
    { label: 'Card Surface', hex: '#111116', sample: 'bg-[#111116]' },
    { label: 'Hairline Border', hex: '#272730', sample: 'bg-[#272730]' },
    { label: 'Muted Text', hex: '#71717a', sample: 'bg-[#71717a]' },
    { label: 'Purple Accent', hex: '#c084fc', sample: 'bg-[#c084fc]' },
  ];

  return (
    <>
      <aside className="w-64 md:w-72 border-r border-white/[0.08] bg-[#0c0c10] flex flex-col flex-shrink-0 select-none z-10 font-sans">
        {/* Section Header */}
        <div className="h-9 border-b border-white/[0.08] flex items-center justify-between px-3 text-[11px] font-bold tracking-[0.06em] uppercase text-zinc-400 bg-[#0f0f14]">
          <div className="flex items-center gap-1.5">
            <Palette size={13} className="text-[#00f2ff]" strokeWidth={2.2} />
            <span className="text-zinc-200">UI DESIGN SYSTEM</span>
          </div>
          <button
            onClick={onClose}
            className="w-6 h-6 flex items-center justify-center hover:text-white text-zinc-500 rounded-md hover:bg-white/[0.06] cursor-pointer transition-colors"
            title="Close Design Sidebar"
          >
            <X size={13} strokeWidth={2} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-3 space-y-3 font-sans">
          {/* Quick instructions & Design Logs Link */}
          <div className="p-3 rounded-xl border border-white/[0.08] bg-[#111116] space-y-2 shadow-sm">
            <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.08em] uppercase font-mono">
              <span className="text-zinc-500">AST PIPELINE</span>
              <span className="px-2 py-0.2 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-400/20">
                LIVE
              </span>
            </div>
            <p className="text-[12px] leading-relaxed text-zinc-400">
              Click any component to inspect layout tokens or insert directly into React code.
            </p>
            {onOpenDesignLogs && (
              <button
                onClick={onOpenDesignLogs}
                className="w-full h-7 px-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 text-[11px] font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-all shadow-sm"
              >
                <Terminal size={12} strokeWidth={2} />
                <span>Open Design Logs</span>
              </button>
            )}
          </div>

          {/* Synthesized Components */}
          <div className="space-y-2">
            <div className="text-[10px] font-bold tracking-[0.08em] uppercase text-zinc-500 font-mono flex items-center justify-between">
              <span>COMPONENTS ({components.length})</span>
            </div>
            <div className="space-y-1.5">
              {components.map((comp) => {
                const Icon = comp.icon;
                return (
                  <div
                    key={comp.id}
                    onClick={() => setSelectedPreviewComponent(comp)}
                    className="p-2.5 rounded-xl border border-white/[0.08] bg-[#111116] hover:border-cyan-400/40 hover:bg-[#14141c] flex items-center justify-between cursor-pointer transition-all group shadow-sm"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon size={14} className="text-[#00f2ff] flex-shrink-0" strokeWidth={2} />
                      <div className="min-w-0">
                        <div className="text-[12px] font-medium text-white truncate group-hover:text-cyan-300 transition-colors">
                          {comp.name}
                        </div>
                        <div className="text-[10px] text-zinc-500 font-mono truncate">{comp.category}</div>
                      </div>
                    </div>
                    <Eye size={13} className="text-zinc-600 group-hover:text-cyan-300 transition-colors flex-shrink-0" />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active Design Tokens */}
          <div className="space-y-2 pt-2 border-t border-white/[0.06]">
            <div className="text-[10px] font-bold tracking-[0.08em] uppercase text-zinc-500 font-mono">
              COLOR TOKENS
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {designTokens.map((tok, idx) => (
                <div
                  key={idx}
                  className="p-2 rounded-lg border border-white/[0.08] bg-[#111116] flex items-center gap-2"
                >
                  <div className={`w-3 h-3 rounded-full ${tok.sample} border border-white/20 shrink-0 shadow-sm`} />
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium text-zinc-200 truncate">{tok.label}</div>
                    <div className="text-[9px] font-mono text-zinc-500">{tok.hex}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Interactive UI Design Inspection Modal */}
      {selectedPreviewComponent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in"
          onClick={() => setSelectedPreviewComponent(null)}
        >
          <div
            className="w-full max-w-xl bg-[#121217] border border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="h-11 border-b border-white/[0.08] bg-[#16161f] px-4 flex items-center justify-between flex-shrink-0 select-none">
              <div className="flex items-center gap-2 text-[14px] font-semibold text-white">
                <selectedPreviewComponent.icon size={16} className="text-[#00f2ff]" />
                <span>{selectedPreviewComponent.name}</span>
              </div>
              <button
                onClick={() => setSelectedPreviewComponent(null)}
                className="w-7 h-7 flex items-center justify-center hover:text-white text-zinc-400 rounded-md hover:bg-white/[0.08] cursor-pointer transition-colors"
                title="Close Preview (Esc)"
              >
                <X size={14} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4 overflow-y-auto flex-1 bg-[#0b0b0e]">
              <div className="space-y-1">
                <div className="text-[10px] font-bold tracking-[0.08em] uppercase text-zinc-500 font-mono">
                  DESCRIPTION
                </div>
                <p className="text-[14px] text-zinc-300 leading-relaxed">
                  {selectedPreviewComponent.description}
                </p>
              </div>

              {/* Rendered Sandbox Box */}
              <div className="p-6 rounded-2xl border border-white/[0.08] bg-[#111116] flex flex-col items-center justify-center min-h-[160px] relative canvas-grid">
                <span className="absolute top-2.5 left-3.5 text-[10px] font-mono text-cyan-400 font-medium">
                  AST SHADOW RENDER
                </span>

                {selectedPreviewComponent.previewType === 'card' && (
                  <div className="w-full max-w-sm p-5 bg-[#161620] border border-white/[0.08] rounded-xl shadow-2xl space-y-3">
                    <div className="flex justify-between items-center text-[12px] text-zinc-400">
                      <span>Monthly Active Developers</span>
                      <span className="text-[#00f2ff] font-bold">+24.8%</span>
                    </div>
                    <div className="text-[24px] font-bold text-white tracking-tight">
                      142,850
                    </div>
                    <div className="h-1.5 w-full bg-white/[0.06] rounded-full overflow-hidden">
                      <div className="h-full bg-[#00f2ff] w-3/4 rounded-full shadow-[0_0_8px_#00f2ff]" />
                    </div>
                  </div>
                )}

                {selectedPreviewComponent.previewType === 'table' && (
                  <div className="w-full text-[12px] font-mono">
                    <div className="grid grid-cols-3 p-2.5 bg-[#161620] rounded-t-xl font-bold text-zinc-400 border-b border-white/[0.08]">
                      <span>Resource</span>
                      <span>Status</span>
                      <span>Latency</span>
                    </div>
                    <div className="grid grid-cols-3 p-2.5 bg-[#0e0e14] border-b border-white/[0.04] text-white">
                      <span>api.startend.dev</span>
                      <span className="text-emerald-400 flex items-center gap-1 font-medium">● Healthy</span>
                      <span className="text-zinc-400">14ms</span>
                    </div>
                    <div className="grid grid-cols-3 p-2.5 bg-[#0e0e14] rounded-b-xl text-white">
                      <span>ast-daemon</span>
                      <span className="text-cyan-300 flex items-center gap-1 font-medium">● Synced</span>
                      <span className="text-zinc-400">22ms</span>
                    </div>
                  </div>
                )}

                {selectedPreviewComponent.previewType === 'button' && (
                  <div className="flex items-center gap-3">
                    <button className="h-8 px-4 bg-[#00f2ff] hover:bg-cyan-300 text-[#042f2e] text-[13px] font-bold rounded-lg transition-all cursor-pointer shadow-[0_0_12px_rgba(0,242,255,0.25)]">
                      Primary Action
                    </button>
                    <button className="h-8 px-4 bg-white/[0.05] hover:bg-white/[0.08] text-zinc-200 text-[13px] font-medium rounded-lg border border-white/[0.08] transition-all cursor-pointer">
                      Secondary
                    </button>
                  </div>
                )}

                {selectedPreviewComponent.previewType === 'modal' && (
                  <div className="w-full max-w-sm p-5 bg-[#161620] border border-white/[0.08] rounded-xl shadow-2xl space-y-3">
                    <div className="text-[14px] font-semibold text-white">Confirmation Dialog</div>
                    <p className="text-zinc-400 text-[12px] leading-relaxed">
                      Are you sure you want to deploy these changes to production?
                    </p>
                    <div className="flex justify-end gap-2 pt-2">
                      <button className="h-7 px-3 rounded-lg text-[12px] font-medium bg-white/[0.05] text-zinc-300">
                        Cancel
                      </button>
                      <button className="h-7 px-3 rounded-lg text-[12px] font-bold bg-[#00f2ff] text-[#042f2e]">
                        Confirm
                      </button>
                    </div>
                  </div>
                )}

                {selectedPreviewComponent.previewType === 'header' && (
                  <div className="w-full p-3 bg-[#161620] border border-white/[0.08] rounded-xl flex items-center justify-between text-[12px]">
                    <span className="text-[13px] font-bold text-[#00f2ff]">STARTEND</span>
                    <div className="h-7 w-36 bg-[#0b0b0e] border border-white/[0.08] rounded-lg px-2.5 text-[11px] text-zinc-400 flex items-center">
                      Search...
                    </div>
                    <div className="w-6 h-6 rounded-full bg-white/[0.1] flex items-center justify-center text-zinc-400 font-mono text-[10px]">
                      U
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="h-12 border-t border-white/[0.08] bg-[#16161f] px-4 flex items-center justify-end gap-2.5 flex-shrink-0">
              <button
                onClick={() => setSelectedPreviewComponent(null)}
                className="h-8 px-3.5 rounded-lg text-[13px] font-medium bg-white/[0.05] hover:bg-white/[0.08] text-zinc-300 border border-white/[0.08] transition-colors cursor-pointer"
              >
                Close Preview
              </button>
              {onInsertComponent && (
                <button
                  onClick={() => {
                    onInsertComponent(selectedPreviewComponent.name);
                    setSelectedPreviewComponent(null);
                  }}
                  className="h-8 px-3.5 rounded-lg text-[13px] font-bold bg-[#00f2ff] hover:bg-cyan-300 text-[#042f2e] transition-all cursor-pointer shadow-[0_0_12px_rgba(0,242,255,0.25)] flex items-center gap-1.5"
                >
                  <PlusCircle size={14} />
                  <span>Insert into React Code</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
