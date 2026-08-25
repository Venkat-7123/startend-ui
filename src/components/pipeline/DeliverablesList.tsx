import React, { useState } from 'react';
import { DeliverableItem, StageId } from '../../types';
import {
  FileText,
  Layers,
  Code2,
  ExternalLink,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Sparkles,
  Cpu,
  BookmarkCheck,
  Hash,
  Shield,
} from 'lucide-react';

interface DeliverablesListProps {
  deliverables: DeliverableItem[];
  stageId: StageId;
  onSelectFileInEditor?: (filePath: string) => void;
}

export const DeliverablesList: React.FC<DeliverablesListProps> = ({
  deliverables = [],
  stageId,
  onSelectFileInEditor,
}) => {
  const safeDeliverables = deliverables || [];
  const [expandedId, setExpandedId] = useState<string | null>(
    safeDeliverables[0]?.id || null
  );

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const getDeliverableIcon = (type: string) => {
    switch (type) {
      case 'research-summary':
      case 'tech-recommendations':
        return <Cpu size={15} className="text-cyan-400" />;
      case 'research-sources':
      case 'api-facts':
        return <ExternalLink size={15} className="text-zinc-400" />;
      case 'requirements':
      case 'user-stories':
      case 'milestones':
      case 'technical-decisions':
        return <BookmarkCheck size={15} className="text-amber-400" />;
      case 'design-tokens':
      case 'page-inventory':
      case 'component-inventory':
        return <Layers size={15} className="text-[#00f2ff]" />;
      case 'requirement-mapping':
      case 'code-manifest':
      case 'approved-build':
        return <Code2 size={15} className="text-emerald-400" />;
      default:
        return <FileText size={15} className="text-zinc-400" />;
    }
  };

  const renderDeliverableContent = (item: DeliverableItem) => {
    const { type, content } = item;

    // 1. Research Summary
    if (type === 'research-summary') {
      return (
        <div className="space-y-3 font-sans text-[13px] text-zinc-300">
          <p className="leading-relaxed bg-white/[0.02] p-3 rounded-lg border border-white/[0.06] text-zinc-200">
            {content.summary}
          </p>
          <div className="space-y-2">
            <h5 className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 font-bold">
              Key Architectural Findings:
            </h5>
            <div className="space-y-1.5 font-mono text-[12px]">
              {content.keyFindings.map((finding: string, idx: number) => (
                <div key={idx} className="flex items-start gap-2 text-zinc-300">
                  <span className="text-[#00f2ff] font-bold">✓</span>
                  <span>{finding}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // 2. Tech Recommendations
    if (type === 'tech-recommendations') {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {content.map((rec: any, idx: number) => (
            <div
              key={idx}
              className="p-3 rounded-lg bg-[#14141c] border border-white/[0.06] space-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-semibold text-white font-mono">
                  {rec.name}
                </span>
                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-400/20">
                  {rec.category}
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 leading-normal">{rec.reason}</p>
            </div>
          ))}
        </div>
      );
    }

    // 3. Research Sources
    if (type === 'research-sources') {
      return (
        <div className="space-y-2 font-mono text-[12px]">
          {content.map((src: any, idx: number) => (
            <div
              key={idx}
              className="p-2.5 rounded-lg bg-[#14141c] border border-white/[0.06] flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="text-zinc-200 font-medium truncate">{src.title}</div>
                <div className="text-[11px] text-zinc-500 truncate">{src.url}</div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-400/20">
                  {src.status}
                </span>
                <span className="text-[10px] text-zinc-500">{src.latency}</span>
              </div>
            </div>
          ))}
        </div>
      );
    }

    // 4. API Facts
    if (type === 'api-facts') {
      return (
        <div className="space-y-2 font-mono text-[12px]">
          {content.map((fact: any, idx: number) => (
            <div
              key={idx}
              className="p-2.5 rounded-lg bg-[#14141c] border border-white/[0.06] flex items-center justify-between"
            >
              <span className="text-cyan-300 font-bold">{fact.key}</span>
              <span className="text-zinc-300">{fact.fact}</span>
            </div>
          ))}
        </div>
      );
    }

    // 5. Requirements (R-01, R-02, etc.)
    if (type === 'requirements') {
      return (
        <div className="space-y-2.5 font-sans">
          {content.map((req: any) => (
            <div
              key={req.id}
              className="p-3 rounded-lg bg-[#14141c] border border-white/[0.06] space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded font-mono font-bold text-[11px] bg-cyan-400/15 text-cyan-300 border border-cyan-400/30">
                    {req.id}
                  </span>
                  <span className="text-[13px] font-semibold text-white">
                    {req.title}
                  </span>
                </div>
                <span className="text-[10px] font-sans font-medium text-zinc-300 bg-white/[0.06] px-2 py-0.5 rounded border border-white/[0.08]">
                  {req.priority}
                </span>
              </div>
              <p className="text-[12px] text-zinc-400 leading-relaxed pl-1">
                {req.description}
              </p>
            </div>
          ))}
        </div>
      );
    }

    // 6. User Stories
    if (type === 'user-stories') {
      return (
        <div className="space-y-2.5 font-sans">
          {content.map((story: any) => (
            <div
              key={story.id}
              className="p-3 rounded-lg bg-[#14141c] border border-white/[0.06] space-y-1 text-[12px]"
            >
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded font-mono font-bold text-[11px] bg-white/[0.06] text-zinc-300 border border-white/[0.08]">
                  {story.id}
                </span>
                <span className="text-zinc-400">As a <strong className="text-white">{story.asA}</strong></span>
              </div>
              <p className="text-zinc-300">
                I want to <strong className="text-cyan-300">{story.iWant}</strong>
              </p>
              <p className="text-zinc-400">
                So that <strong className="text-zinc-200">{story.soThat}</strong>
              </p>
            </div>
          ))}
        </div>
      );
    }

    // 7. Milestones
    if (type === 'milestones') {
      return (
        <div className="space-y-2 font-mono text-[12px]">
          {content.map((m: any) => (
            <div
              key={m.order}
              className="p-3 rounded-lg bg-[#14141c] border border-white/[0.06] flex items-center justify-between"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-[10px] font-bold border border-emerald-400/30">
                  {m.order}
                </span>
                <span className="text-zinc-200 font-medium">{m.title}</span>
              </div>
              <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-400/20">
                {m.status}
              </span>
            </div>
          ))}
        </div>
      );
    }

    // 8. Technical Decisions (ADRs)
    if (type === 'technical-decisions') {
      return (
        <div className="space-y-2.5 font-sans">
          {content.map((adr: any) => (
            <div
              key={adr.id}
              className="p-3 rounded-lg bg-[#14141c] border border-white/[0.06] space-y-1.5 text-[12px]"
            >
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded font-mono font-bold text-[11px] bg-amber-400/15 text-amber-300 border border-amber-400/30">
                  {adr.id}
                </span>
                <span className="text-[13px] font-semibold text-white">{adr.title}</span>
              </div>
              <div className="text-zinc-300 pl-1">
                <span className="text-zinc-500 font-mono">Decision: </span>
                {adr.decision}
              </div>
              <div className="text-zinc-400 pl-1">
                <span className="text-zinc-500 font-mono">Rationale: </span>
                {adr.rationale}
              </div>
            </div>
          ))}
        </div>
      );
    }

    // 9. Design Tokens
    if (type === 'design-tokens') {
      return (
        <div className="space-y-3 font-sans">
          <div className="space-y-2">
            <h5 className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 font-bold">
              Color Token Palette:
            </h5>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-[11px]">
              {content.palette.map((c: any, idx: number) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-lg bg-[#14141c] border border-white/[0.06] flex items-center gap-2.5"
                >
                  <div
                    className="w-5 h-5 rounded-md border border-white/20 shrink-0"
                    style={{ backgroundColor: c.value.startsWith('#') ? c.value : '#1f1f21' }}
                  />
                  <div className="min-w-0">
                    <div className="text-white font-bold truncate">{c.name}</div>
                    <div className="text-zinc-400 text-[10px] truncate">{c.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // 10. Requirement-to-Code Mapping
    if (type === 'requirement-mapping') {
      return (
        <div className="space-y-2.5 font-mono text-[12px]">
          {content.map((mapItem: any, idx: number) => (
            <div
              key={idx}
              className="p-3 rounded-lg bg-[#14141c] border border-white/[0.06] space-y-2"
            >
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded font-bold text-[11px] bg-cyan-400/15 text-cyan-300 border border-cyan-400/30">
                  {mapItem.requirementId}
                </span>
                <span className="text-white font-sans font-semibold text-[13px]">
                  {mapItem.title}
                </span>
              </div>
              <div className="pl-2 space-y-1">
                <span className="text-zinc-500 text-[11px]">Mapped Target Files:</span>
                <div className="flex flex-wrap gap-1.5">
                  {mapItem.files.map((file: string, fIdx: number) => (
                    <button
                      key={fIdx}
                      onClick={() => onSelectFileInEditor && onSelectFileInEditor(file)}
                      className="px-2 py-1 rounded bg-[#1c1c28] hover:bg-cyan-500/20 text-cyan-300 text-[11px] border border-white/[0.08] hover:border-cyan-400/40 transition-colors cursor-pointer flex items-center gap-1"
                    >
                      <Code2 size={11} />
                      <span>{file}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    }

    // 11. Code Manifest
    if (type === 'code-manifest') {
      return (
        <div className="space-y-2 font-mono text-[12px]">
          {content.map((f: any, idx: number) => (
            <div
              key={idx}
              className="p-2.5 rounded-lg bg-[#14141c] border border-white/[0.06] flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <Code2 size={13} className="text-cyan-400" />
                <span className="text-zinc-200 font-medium">{f.path}</span>
              </div>
              <div className="flex items-center gap-3 text-[11px] text-zinc-400">
                <span>{f.lines} lines</span>
                <span className="text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded border border-emerald-400/20">
                  {f.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      );
    }

    // Fallback JSON or raw view
    return (
      <pre className="p-3 bg-[#14141c] rounded-lg border border-white/[0.06] text-zinc-300 font-mono text-[11px] overflow-x-auto">
        {JSON.stringify(content, null, 2)}
      </pre>
    );
  };

  return (
    <div className="space-y-3 font-sans">
      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 uppercase tracking-wider font-bold">
        <span>DELIVERABLES ({safeDeliverables.length})</span>
        <span>Version Authoritative Artifacts</span>
      </div>

      <div className="space-y-3">
        {safeDeliverables.map((item) => {
          const isExpanded = expandedId === item.id;

          return (
            <div
              key={item.id}
              className="rounded-xl border border-white/[0.08] bg-[#111116] overflow-hidden shadow-md transition-all"
            >
              {/* Deliverable Header Accordion Bar */}
              <button
                type="button"
                onClick={() => toggleExpand(item.id)}
                className="w-full px-4 py-3 bg-[#13131a] hover:bg-[#161622] flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-6 h-6 rounded-md bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
                    {getDeliverableIcon(item.type)}
                  </div>
                  <div className="min-w-0">
                    <span className="text-[13px] font-semibold text-white truncate block">
                      {item.title}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      Type: {item.type} • v{item.version}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-400/20">
                    {item.validationStatus}
                  </span>
                  {isExpanded ? (
                    <ChevronDown size={14} className="text-zinc-400" />
                  ) : (
                    <ChevronRight size={14} className="text-zinc-400" />
                  )}
                </div>
              </button>

              {/* Accordion Content */}
              {isExpanded && (
                <div className="p-4 border-t border-white/[0.06] bg-[#0c0c10]/95 animate-fade-in">
                  {renderDeliverableContent(item)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
