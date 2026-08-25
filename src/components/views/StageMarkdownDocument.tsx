import React, { useState } from 'react';
import { PipelineStage, StageId } from '../../types';
import {
  FileText,
  CheckCircle2,
  Lock,
  Clock,
  RotateCw,
  Play,
  Copy,
  Check,
  Code2,
  ExternalLink,
  History,
  ShieldCheck,
  ChevronRight,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { VersionHistoryDrawer } from '../pipeline/VersionHistoryDrawer';

interface StageMarkdownDocumentProps {
  stage: PipelineStage;
  stageId: StageId;
  allStages: Record<StageId, PipelineStage>;
  onSelectStage: (stageId: StageId) => void;
  onApproveStage: (stageId: StageId) => void;
  onRequestChanges: (stageId: StageId, feedback: string) => void;
  onRevalidateStage: (stageId: StageId) => void;
  onRunAgentStep: (stageId: StageId) => void;
  onSelectFileInEditor?: (filePath: string) => void;
  onOpenLivePreview?: () => void;
  onOpenDeploy?: () => void;
}

export const StageMarkdownDocument: React.FC<StageMarkdownDocumentProps> = ({
  stage,
  stageId,
  allStages,
  onSelectStage,
  onApproveStage,
  onRequestChanges,
  onRevalidateStage,
  onRunAgentStep,
  onSelectFileInEditor,
  onOpenLivePreview,
  onOpenDeploy,
}) => {
  const [viewMode, setViewMode] = useState<'rendered' | 'raw'>('rendered');
  const [isVersionDrawerOpen, setIsVersionDrawerOpen] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [showFeedbackInput, setShowFeedbackInput] = useState(false);
  const [copiedRaw, setCopiedRaw] = useState(false);

  const stageOrder: StageId[] = ['research', 'planning', 'ui-design', 'frontend'];
  const currentIndex = stageOrder.indexOf(stageId);
  const nextStageId = currentIndex < stageOrder.length - 1 ? stageOrder[currentIndex + 1] : null;
  const nextStage = nextStageId ? allStages[nextStageId] : null;

  const isApproved = stage.approvalStatus === 'APPROVED';
  const isPending = stage.approvalStatus === 'PENDING_REVIEW';
  const isChangesRequested = stage.approvalStatus === 'CHANGES_REQUESTED';
  const isLocked = stage.isLocked;

  const fileName = `${stage.id}.md`;

  const handleCopyRaw = () => {
    navigator.clipboard.writeText(getRawMarkdown());
    setCopiedRaw(true);
    setTimeout(() => setCopiedRaw(false), 2000);
  };

  const handleApprove = () => {
    onApproveStage(stage.id);
  };

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;
    onRequestChanges(stage.id, feedbackText);
    setFeedbackText('');
    setShowFeedbackInput(false);
  };

  // Generate Raw Markdown for Raw View & Copying
  const getRawMarkdown = (): string => {
    if (stage.id === 'research') {
      return `# Research
> Knowledge & specification extraction

**Status:** ${isApproved ? 'Approved' : isLocked ? 'Locked' : 'Awaiting Review'}  
**Version:** v${stage.currentVersion}  
**Agent:** ${stage.agentName}  
**Model:** ${stage.modelBadge}  

---

## Summary
Build an AI-native developer workspace with sequential development stages, Monaco editor integration, and live runtime verification.

---

## Technical Constraints
- React + TypeScript
- Monaco Editor
- Live runtime execution
- Sequential agent pipeline
- Shared project context

---

## Recommended Technology Stack
| Technology | Purpose | Reason |
|------------|---------|--------|
| React 19 | UI Framework | Component architecture & fast reconciliation |
| TypeScript 5.7 | Type Safety | Strict contract enforcement & maintainability |
| Monaco Editor | Editor Buffer | Full IDE editing capabilities & syntax highlighting |
| Tailwind CSS | Styling System | Design token fidelity & zero-runtime overhead |
| Vite | Build & Dev Server | Instant HMR & ESM module bundling |

---

## Dependencies
- \`@monaco-editor/react\`: \`^4.7.0\`
- \`lucide-react\`: \`^1.16.0\`
- \`tailwindcss\`: \`^4.0.0\`

---

## Verified Sources
- [React 19 Official Documentation](https://react.dev) (Status: 200 OK, Latency: 42ms)
- [Monaco Editor API Reference](https://microsoft.github.io/monaco-editor) (Status: 200 OK, Latency: 65ms)
- [Tailwind CSS v4 Specification](https://tailwindcss.com) (Status: 200 OK, Latency: 38ms)

---

## API & Version Facts
- \`monaco.editor.createModel\`: Synchronous memory model with AST token provider
- \`React.useTransition\`: Concurrent rendering for heavy AST diff updates
- Web Worker API: Background compiler & TypeScript language service

---

## Validation
- [x] Sources verified (3/3 reachable)
- [x] API versions checked & compatible
- [x] Recommendations match requirements

**Validation: PASSED**

---

## Approval
${isApproved ? '**Stage approved** — The approved Research document becomes the input context for Planning.' : '**Awaiting Approval** — Review research before proceeding to Planning.'}
`;
    }

    if (stage.id === 'planning') {
      return `# Implementation Plan
> Application architecture, requirements and milestones

**Status:** ${isApproved ? 'Approved' : isLocked ? 'Locked' : 'Awaiting Approval'}  
**Version:** v${stage.currentVersion}  
**Agent:** ${stage.agentName}  
**Model:** ${stage.modelBadge}  

---

## 1. Objective
Build an AI-native developer workspace that allows users to describe an application and progressively transform the requirement into a validated implementation.

---

## 2. Requirements

### R-01 — Project Prompt
The user can provide a natural-language project requirement.

### R-02 — Research
The system researches technical constraints and implementation patterns.

### R-03 — Planning
The system produces an implementation plan.

### R-04 — UI Design
The system produces the interface specification.

### R-05 — Frontend
The system generates the application.

---

## 3. Application Structure
\`\`\`text
src/
├── components/
│   ├── layout/
│   ├── sidebars/
│   ├── views/
│   └── modals/
├── data/
├── types/
└── App.tsx
\`\`\`

---

## 4. User Stories
- **US-01**: As a developer, I want to review technical research before planning begins, so architecture decisions are grounded.
- **US-02**: As an engineer, I want explicit requirement IDs (R-01..R-05) traced to code files, so nothing is missed.
- **US-03**: As a tech lead, I want human approval gates to unlock downstream stages, preventing out-of-order hallucinations.

---

## 5. Architectural Decision Records (ADRs)
| ADR ID | Decision | Status | Rationale |
|--------|----------|--------|-----------|
| ADR-01 | Sequential Stage Dependency DAG | Accepted | Prevents downstream hallucination before foundation is approved |
| ADR-02 | In-Editor Markdown Spec Viewer | Accepted | High developer readability matching modern IDE conventions |
| ADR-03 | Dual View (Rendered / Raw .md) | Accepted | Developers can inspect raw markdown or rendered document |

---

## 6. Milestone Schedule
1. **M1**: Research synthesis & constraint verification (Completed)
2. **M2**: Architecture & functional requirements specification (Current)
3. **M3**: UI design tokens & atomic component inventory (Next)
4. **M4**: React component implementation & Monaco AST sync (Upcoming)

---

## 7. Validation
- [x] All 5 requirements have unique identifiers (R-01 to R-05)
- [x] Dependency graph forms a valid acyclic DAG
- [x] Architecture matches research technical constraints

**Validation: PASSED (3/3 checks)**

---

## 8. Approval
${isApproved ? '**Stage approved** — The approved Plan document unlocks UI Design specification.' : '**Awaiting Approval** — Approve this plan to unlock Stage 3: UI Design.'}
`;
    }

    if (stage.id === 'ui-design') {
      return `# UI Design Specification
> Design tokens, component inventory, layout hierarchy & states

**Status:** ${isApproved ? 'Approved' : isLocked ? 'Locked' : 'Awaiting Approval'}  
**Version:** v${stage.currentVersion}  
**Agent:** ${stage.agentName}  
**Model:** ${stage.modelBadge}  

---

## 1. Color Palette Tokens
| Token | Hex | Role | Contrast vs #0b0b0e |
|-------|-----|------|---------------------|
| --bg-app | #0b0b0e | Primary canvas | Base |
| --surface-1 | #101015 | Container & sidebars | 1.15:1 |
| --surface-2 | #16161f | Interactive items | 1.3:1 |
| --accent-cyan | #00f2ff | Brand & primary focus | 14.8:1 (AAA) |
| --text-primary | #f4f4f6 | Headings & high-contrast | 18.2:1 (AAA) |
| --text-secondary | #9d9da8 | Body copy & subtext | 6.8:1 (AA) |

---

## 2. Typography Hierarchy
| Level | Font Family | Size | Weight | Line Height |
|-------|-------------|------|--------|-------------|
| H1 | Inter | 22px (1.375rem) | 700 Bold | 1.3 |
| H2 | Inter | 16px (1rem) | 600 SemiBold | 1.4 |
| H3 | Inter | 14px (0.875rem) | 600 SemiBold | 1.5 |
| Body | Inter | 13px (0.8125rem) | 400 Regular | 1.6 |
| Code / Mono | JetBrains Mono | 12px (0.75rem) | 500 Medium | 1.5 |

---

## 3. Component Inventory & Atomic Hierarchy
- [x] **TopBar**: Single-line 3-zone header (Brand — Workspace Breadcrumb — Actions)
- [x] **SideNav**: Compact 48px icon rail (Files, Search, Plan, Agents)
- [x] **PlanSidebar**: Sequential 4-stage pipeline navigation with live status badges
- [x] **StageDocumentView**: Clean markdown document viewer with inline approval and validation
- [x] **MonacoEditor**: High-performance code editor buffer with tabs and syntax highlighting
- [x] **RuntimePreview**: Live responsive app rendering iframe & terminal emulator

---

## 4. Responsive Viewport Rules
- **Desktop (>= 1024px)**: Full sidebars + split document/code editor + copilot drawer
- **Tablet (768px - 1023px)**: Collapsible sidebar overlay + full width editor
- **Mobile (< 768px)**: Compact status & single column layout

---

## 5. Validation Suite
- [x] WCAG AA contrast ratio compliance verified across all tokens
- [x] Single-line control contract enforced without multi-line button wrapping
- [x] Nested radius math verified (outer 12px -> inner 6px)

**Validation: PASSED (3/3 checks)**

---

## 6. Approval
${isApproved ? '**Stage approved** — Design tokens and specifications unlocked Stage 4: Frontend.' : '**Awaiting Approval** — Approve design specification to unlock Stage 4: Frontend.'}
`;
    }

    // Frontend Stage
    return `# Frontend Architecture & Implementation
> Component hierarchy, requirement mapping & build verification

**Status:** ${isApproved ? 'Approved' : isLocked ? 'Locked' : 'Ready for Build'}  
**Version:** v${stage.currentVersion}  
**Agent:** ${stage.agentName}  
**Model:** ${stage.modelBadge}  

---

## 1. Implementation Summary
Full implementation of the AI-native developer workspace with sequential stage markdown documents, Monaco editor buffer, and live runtime execution.

---

## 2. Requirements to Code Traceability Matrix
| Req ID | Requirement Description | Implementing Component | Verification Test |
|--------|-------------------------|------------------------|-------------------|
| R-01 | Project Prompt Input | \`WelcomeOriginView.tsx\` | Prompt dispatch -> Pipeline init |
| R-02 | Research Knowledge Base | \`specs/research.md\` | Verified sources & stack |
| R-03 | Implementation Planning | \`specs/planning.md\` | Requirement IDs & ADRs |
| R-04 | UI Design Tokens & Spec | \`specs/ui-design.md\` | Contrast check & token table |
| R-05 | Monaco Editor & Runtime | \`ExplorerCodeView.tsx\` + \`OutputRuntimeView.tsx\` | AST sync & terminal logs |

---

## 3. Generated File Manifest
\`\`\`text
src/
├── components/
│   ├── layout/
│   │   ├── TopBar.tsx
│   │   ├── SideNav.tsx
│   │   └── StatusBar.tsx
│   ├── sidebars/
│   │   ├── ExplorerSidebar.tsx
│   │   ├── PlanSidebar.tsx
│   │   ├── SearchSidebar.tsx
│   │   └── AgentsSidebar.tsx
│   ├── views/
│   │   ├── StageMarkdownDocument.tsx   # Markdown specification reader
│   │   ├── ExplorerCodeView.tsx        # Monaco code editor
│   │   ├── OutputRuntimeView.tsx       # Live app preview & terminal
│   │   └── WelcomeOriginView.tsx       # Project prompt launcher
│   └── modals/
├── data/mockData.ts
└── App.tsx
\`\`\`

---

## 4. Build & Compiler Diagnostics
- [x] TypeScript compilation: 0 errors (\`tsc --noEmit\`)
- [x] ESLint rules pass: Clean code style
- [x] Production bundle size: 142 KB gzipped
- [x] AST synchronization verified

**Build Status: SUCCESSFUL**

---

## 5. Final Approval & Deployment
${isApproved ? '**Stage Approved — Application ready for deployment**' : '**Awaiting Final Review — Verify build before production deployment**'}
`;
  };

  return (
    <div className="flex-1 flex flex-col bg-[#0b0b0e] overflow-hidden select-none font-sans">
      {/* Top Document Bar: Mode Switcher, Version, Review Approval Actions */}
      <div className="h-10 border-b border-white/[0.08] bg-[#101015] px-3 sm:px-4 flex items-center justify-between font-sans select-none shrink-0 gap-2 overflow-x-auto">
        <div className="flex items-center gap-2 shrink-0">
          <FileText size={14} className="text-zinc-400" />
          <span className="font-sans text-[14px] font-semibold text-zinc-100">{fileName}</span>
          <span className="text-zinc-500">•</span>
          <span className="font-sans text-[13px] font-normal text-zinc-400 hidden sm:inline">Stage {stage.order}: {stage.name}</span>
          <span className="text-zinc-600 hidden sm:inline">|</span>
          <span
            className={`px-2 py-0.5 rounded font-sans text-[11px] font-medium ${
              isApproved
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-400/20'
                : isLocked
                ? 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                : isChangesRequested
                ? 'bg-rose-500/10 text-rose-300 border border-rose-400/20'
                : 'bg-amber-500/10 text-amber-400 border border-amber-400/20'
            }`}
          >
            {isApproved ? 'Approved' : isLocked ? 'Locked' : isChangesRequested ? 'Changes Requested' : 'Awaiting Review'}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Top Review Approval & Request Changes Action Controls */}
          {!isLocked && !isApproved && (
            <div className="flex items-center gap-1.5 border-r border-white/[0.1] pr-2">
              <button
                onClick={() => setShowFeedbackInput((prev) => !prev)}
                className="h-7 px-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 border border-white/[0.1] cursor-pointer transition-colors font-medium text-[12px] flex items-center gap-1"
                title="Request changes from agent"
              >
                <span>Request Changes</span>
              </button>
              <button
                onClick={handleApprove}
                className="h-7 px-3 rounded-lg bg-[#00f2ff] hover:bg-cyan-300 text-[#042f2e] font-semibold cursor-pointer transition-all shadow-[0_0_10px_rgba(0,242,255,0.25)] flex items-center gap-1.5 text-[12px]"
                title="Approve stage specification"
              >
                <CheckCircle2 size={13} />
                <span>Approve Stage</span>
              </button>
            </div>
          )}

          {isApproved && (
            <div className="flex items-center gap-1.5 border-r border-white/[0.1] pr-2">
              <button
                onClick={() => setShowFeedbackInput((prev) => !prev)}
                className="h-7 px-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] text-zinc-400 hover:text-zinc-200 border border-white/[0.08] cursor-pointer transition-colors font-medium text-[11px]"
                title="Request changes on approved stage"
              >
                <span>Request Changes</span>
              </button>
              {nextStageId ? (
                <button
                  onClick={() => onSelectStage(nextStageId)}
                  className="h-7 px-2.5 rounded-lg bg-cyan-400/15 hover:bg-cyan-400/25 text-cyan-300 border border-cyan-400/30 font-semibold cursor-pointer transition-all flex items-center gap-1 text-[12px]"
                  title={`Open Next Stage: ${nextStage?.name}`}
                >
                  <span>Next: {nextStage?.name}</span>
                  <ArrowRight size={12} />
                </button>
              ) : (
                <button
                  onClick={() => {
                    if (onSelectFileInEditor) onSelectFileInEditor('src/App.tsx');
                    else if (onOpenDeploy) onOpenDeploy();
                  }}
                  className="h-7 px-2.5 rounded-lg bg-cyan-400/15 hover:bg-cyan-400/25 text-cyan-300 border border-cyan-400/30 font-semibold cursor-pointer transition-all flex items-center gap-1 text-[12px]"
                >
                  <span>Open Code</span>
                  <Code2 size={12} />
                </button>
              )}
            </div>
          )}

          {/* Rendered vs Raw Mode Switcher */}
          <div className="flex items-center bg-[#181822] p-0.5 rounded-lg border border-white/[0.08] text-[11px]">
            <button
              onClick={() => setViewMode('rendered')}
              className={`px-2.5 py-0.5 rounded-md transition-colors cursor-pointer font-sans text-[11px] ${
                viewMode === 'rendered'
                  ? 'bg-white/[0.1] text-white font-medium shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200 font-medium'
              }`}
            >
              Preview
            </button>
            <button
              onClick={() => setViewMode('raw')}
              className={`px-2.5 py-0.5 rounded-md transition-colors cursor-pointer font-sans text-[11px] ${
                viewMode === 'raw'
                  ? 'bg-white/[0.1] text-white font-medium shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200 font-medium'
              }`}
            >
              Raw .md
            </button>
          </div>

          <button
            onClick={handleCopyRaw}
            className="h-7 px-2 rounded bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 border border-white/[0.08] flex items-center gap-1 cursor-pointer transition-colors font-sans text-[11px] font-medium"
            title="Copy Markdown Source"
          >
            {copiedRaw ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} className="text-zinc-400" />}
            <span className="hidden sm:inline">{copiedRaw ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            onClick={() => setIsVersionDrawerOpen(true)}
            className="h-7 px-2.5 rounded bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 border border-white/[0.08] flex items-center gap-1 cursor-pointer transition-colors font-mono text-[11px] font-medium"
            title="View stage version history"
          >
            <History size={11} className="text-zinc-400" />
            <span>v{stage.currentVersion}</span>
          </button>
        </div>
      </div>

      {/* Collapsible Top Request Changes Feedback Banner */}
      {showFeedbackInput && (
        <div className="bg-[#12121a] border-b border-white/[0.1] px-4 py-3 shrink-0">
          <form onSubmit={handleSubmitFeedback} className="max-w-3xl mx-auto space-y-2 font-sans">
            <div className="flex items-center justify-between">
              <label className="text-[12px] font-semibold text-cyan-300 flex items-center gap-1.5">
                <RotateCw size={12} className="animate-spin text-cyan-400" />
                <span>Developer Directive for Stage {stage.order} (will create v{stage.currentVersion + 1} and re-execute agent):</span>
              </label>
              <button
                type="button"
                onClick={() => setShowFeedbackInput(false)}
                className="text-[11px] text-zinc-400 hover:text-white"
              >
                ✕ Close
              </button>
            </div>
            <textarea
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              placeholder="e.g. Please add WebSocket resilience, enforce R-06 constraint, or refine the UI component inventory..."
              rows={2}
              autoFocus
              className="w-full bg-[#181824] border border-white/[0.12] text-[13px] font-sans text-zinc-100 p-2.5 rounded-lg outline-none focus:border-[#00f2ff] transition-colors"
            />
            <div className="flex justify-end gap-2 text-[12px] font-sans">
              <button
                type="button"
                onClick={() => setShowFeedbackInput(false)}
                className="px-3 py-1 rounded text-zinc-400 hover:text-zinc-200 font-medium cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!feedbackText.trim()}
                className="px-3.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-400/30 font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Directive &amp; Re-run Agent
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Main Document Content Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-[#0b0b0e]">
        <div className="max-w-3xl mx-auto">
          {viewMode === 'raw' ? (
            /* RAW MARKDOWN CODE BLOCK */
            <div className="bg-[#09090c] border border-white/[0.08] rounded-xl p-5 font-mono text-[13px] font-normal text-zinc-300 overflow-x-auto leading-relaxed shadow-xl">
              <pre className="whitespace-pre-wrap">{getRawMarkdown()}</pre>
            </div>
          ) : (
            /* RENDERED MARKDOWN DOCUMENT */
            <article className="font-sans text-zinc-200 space-y-6 select-text">
              {/* Document Header */}
              <div className="space-y-3">
                <h1 className="font-sans text-[32px] font-bold text-white tracking-[-0.025em] flex items-center gap-3">
                  <span>{stage.name === 'Research' ? 'Research Specification' : stage.name === 'Planning' ? 'Implementation Plan' : stage.name === 'UI Design' ? 'UI Design Specification' : 'Frontend Architecture & Implementation'}</span>
                </h1>

                <blockquote className="border-l-2 border-white/[0.2] pl-3.5 font-sans text-[14px] text-zinc-400 italic bg-white/[0.02] py-1 rounded-r">
                  {stage.subtitle}
                </blockquote>

                {/* Metadata List */}
                <div className="font-sans text-[13px] text-zinc-300 space-y-1.5 pt-1">
                  <div>
                    <strong className="text-zinc-100 font-semibold">Status:</strong>{' '}
                    <span className={`font-sans font-medium ${isApproved ? 'text-emerald-400' : isLocked ? 'text-zinc-500' : 'text-amber-400'}`}>
                      {isApproved ? 'Approved' : isLocked ? 'Locked (Pending Previous Stage)' : 'Awaiting Review'}
                    </span>
                  </div>
                  <div>
                    <strong className="text-zinc-100 font-semibold">Version:</strong>{' '}
                    <span className="font-mono text-[13px] font-medium text-zinc-300">v{stage.currentVersion}</span>
                  </div>
                  <div>
                    <strong className="text-zinc-100 font-semibold">Agent:</strong>{' '}
                    <span className="font-sans font-medium text-zinc-300">{stage.agentName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <strong className="text-zinc-100 font-semibold">Model:</strong>{' '}
                    <span className="font-sans text-[11px] font-medium px-2 py-0.5 rounded-full bg-white/[0.06] text-zinc-300 border border-white/[0.08]">
                      {stage.modelBadge}
                    </span>
                  </div>
                </div>
              </div>

              <hr className="border-white/[0.1] my-5" />

              {/* STAGE-SPECIFIC DOCUMENT BODY */}
              {stage.id === 'research' && (
                <div className="space-y-6 font-sans text-[15px] font-normal leading-[1.65]">
                  {/* Summary */}
                  <section className="space-y-2">
                    <h2 className="font-sans text-[20px] font-semibold text-white tracking-[-0.015em]">Summary</h2>
                    <p className="font-sans text-[15px] font-normal leading-[1.65] text-zinc-300">
                      Build an AI-native developer workspace with sequential development stages, Monaco editor integration, and live runtime verification.
                    </p>
                  </section>

                  <hr className="border-white/[0.08]" />

                  {/* Technical Constraints */}
                  <section className="space-y-2">
                    <h2 className="font-sans text-[20px] font-semibold text-white tracking-[-0.015em]">Technical Constraints</h2>
                    <ul className="list-disc pl-5 space-y-1 font-sans text-[15px] font-normal leading-[1.65] text-zinc-300">
                      <li>React + TypeScript strict type checking</li>
                      <li>Monaco Editor memory model for buffer editing</li>
                      <li>Live runtime execution via sandbox iframe &amp; terminal</li>
                      <li>Sequential agent pipeline with human approval gates</li>
                      <li>Shared project context across all stage deliverables</li>
                    </ul>
                  </section>

                  <hr className="border-white/[0.08]" />

                  {/* Recommended Technology Stack */}
                  <section className="space-y-2">
                    <h2 className="font-sans text-[20px] font-semibold text-white tracking-[-0.015em]">Recommended Technology Stack</h2>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left font-sans text-[13px] border-collapse">
                        <thead>
                          <tr className="border-b border-white/[0.12] text-zinc-400">
                            <th className="py-2 pr-4 font-semibold">Technology</th>
                            <th className="py-2 px-4 font-semibold">Purpose</th>
                            <th className="py-2 pl-4 font-semibold">Reason</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.06] text-zinc-300">
                          <tr>
                            <td className="py-2.5 pr-4 text-zinc-200 font-mono text-[13px] font-medium">React 19</td>
                            <td className="py-2.5 px-4 font-sans">UI Framework</td>
                            <td className="py-2.5 pl-4 font-sans">Component architecture &amp; fast reconciliation</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 pr-4 text-zinc-200 font-mono text-[13px] font-medium">TypeScript 5.7</td>
                            <td className="py-2.5 px-4 font-sans">Type Safety</td>
                            <td className="py-2.5 pl-4 font-sans">Strict contract enforcement &amp; maintainability</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 pr-4 text-zinc-200 font-mono text-[13px] font-medium">Monaco Editor</td>
                            <td className="py-2.5 px-4 font-sans">Editor Buffer</td>
                            <td className="py-2.5 pl-4 font-sans">Full IDE editing capabilities &amp; syntax highlighting</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 pr-4 text-zinc-200 font-mono text-[13px] font-medium">Tailwind CSS</td>
                            <td className="py-2.5 px-4 font-sans">Styling System</td>
                            <td className="py-2.5 pl-4 font-sans">Design token fidelity &amp; zero-runtime overhead</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>

                  <hr className="border-white/[0.08]" />

                  {/* Dependencies */}
                  <section className="space-y-2">
                    <h2 className="font-sans text-[20px] font-semibold text-white tracking-[-0.015em]">Dependencies</h2>
                    <ul className="list-disc pl-5 space-y-1 text-zinc-300 font-sans text-[14px]">
                      <li><code className="text-zinc-200 bg-white/[0.05] px-1.5 py-0.5 rounded font-mono text-[12px]">@monaco-editor/react</code>: <span className="font-mono text-[12px] text-zinc-400">^4.7.0</span> (Core IDE buffer)</li>
                      <li><code className="text-zinc-200 bg-white/[0.05] px-1.5 py-0.5 rounded font-mono text-[12px]">lucide-react</code>: <span className="font-mono text-[12px] text-zinc-400">^1.16.0</span> (Icon system)</li>
                      <li><code className="text-zinc-200 bg-white/[0.05] px-1.5 py-0.5 rounded font-mono text-[12px]">tailwindcss</code>: <span className="font-mono text-[12px] text-zinc-400">^4.0.0</span> (Modern styling)</li>
                    </ul>
                  </section>

                  <hr className="border-white/[0.08]" />

                  {/* Verified Sources */}
                  <section className="space-y-2">
                    <h2 className="font-sans text-[20px] font-semibold text-white tracking-[-0.015em]">Verified Sources</h2>
                    <ul className="list-disc pl-5 space-y-1.5 font-sans text-[15px] text-zinc-300">
                      <li>
                        <span className="text-cyan-400 hover:text-cyan-300 font-medium underline">React 19 Official Documentation</span> — <code className="text-xs text-emerald-400 font-mono">200 OK (42ms)</code>
                      </li>
                      <li>
                        <span className="text-cyan-400 hover:text-cyan-300 font-medium underline">Monaco Editor API Reference</span> — <code className="text-xs text-emerald-400 font-mono">200 OK (65ms)</code>
                      </li>
                      <li>
                        <span className="text-cyan-400 hover:text-cyan-300 font-medium underline">Tailwind CSS v4 Specification</span> — <code className="text-xs text-emerald-400 font-mono">200 OK (38ms)</code>
                      </li>
                    </ul>
                  </section>

                  <hr className="border-white/[0.08]" />

                  {/* API & Version Facts */}
                  <section className="space-y-2">
                    <h2 className="font-sans text-[20px] font-semibold text-white tracking-[-0.015em]">API &amp; Version Facts</h2>
                    <ul className="list-disc pl-5 space-y-1 text-zinc-300 font-sans text-[14px]">
                      <li><code className="text-zinc-200 bg-white/[0.05] px-1.5 py-0.5 rounded font-mono text-[12px]">monaco.editor.createModel</code>: Synchronous memory model with AST token provider</li>
                      <li><code className="text-zinc-200 bg-white/[0.05] px-1.5 py-0.5 rounded font-mono text-[12px]">React.useTransition</code>: Concurrent rendering for heavy AST diff updates</li>
                      <li><code className="text-zinc-200 bg-white/[0.05] px-1.5 py-0.5 rounded font-mono text-[12px]">Web Worker API</code>: Background compiler &amp; TypeScript language service</li>
                    </ul>
                  </section>
                </div>
              )}

              {stage.id === 'planning' && (
                <div className="space-y-6 font-sans text-[15px] font-normal leading-[1.65]">
                  {/* 1. Objective */}
                  <section className="space-y-2">
                    <h2 className="font-sans text-[20px] font-semibold text-white tracking-[-0.015em]">1. Objective</h2>
                    <p className="font-sans text-[15px] font-normal leading-[1.65] text-zinc-300">
                      Build an AI-native developer workspace that allows users to describe an application and progressively transform the requirement into a validated implementation.
                    </p>
                  </section>

                  <hr className="border-white/[0.08]" />

                  {/* 2. Requirements */}
                  <section className="space-y-3">
                    <h2 className="font-sans text-[20px] font-semibold text-white tracking-[-0.015em]">2. Requirements</h2>
                    
                    <div className="space-y-2 pl-2 border-l border-white/[0.08]">
                      <div>
                        <h3 className="font-sans text-[16px] font-semibold text-white">R-01 — Project Prompt</h3>
                        <p className="font-sans text-[14px] text-zinc-400">The user can provide a natural-language project requirement.</p>
                      </div>

                      <div>
                        <h3 className="font-sans text-[16px] font-semibold text-white">R-02 — Research</h3>
                        <p className="font-sans text-[14px] text-zinc-400">The system researches technical constraints and implementation patterns.</p>
                      </div>

                      <div>
                        <h3 className="font-sans text-[16px] font-semibold text-white">R-03 — Planning</h3>
                        <p className="font-sans text-[14px] text-zinc-400">The system produces an implementation plan.</p>
                      </div>

                      <div>
                        <h3 className="font-sans text-[16px] font-semibold text-white">R-04 — UI Design</h3>
                        <p className="font-sans text-[14px] text-zinc-400">The system produces the interface specification.</p>
                      </div>

                      <div>
                        <h3 className="font-sans text-[16px] font-semibold text-white">R-05 — Frontend</h3>
                        <p className="font-sans text-[14px] text-zinc-400">The system generates the application.</p>
                      </div>
                    </div>
                  </section>

                  <hr className="border-white/[0.08]" />

                  {/* 3. Application Structure */}
                  <section className="space-y-2">
                    <h2 className="font-sans text-[20px] font-semibold text-white tracking-[-0.015em]">3. Application Structure</h2>
                    <div className="bg-[#09090c] border border-white/[0.08] rounded-lg p-3.5 font-mono text-[12px] text-zinc-300">
                      <pre className="text-zinc-300 font-mono text-[12px]">{`src/
├── components/
│   ├── layout/
│   │   ├── TopBar.tsx
│   │   ├── SideNav.tsx
│   │   └── StatusBar.tsx
│   ├── sidebars/
│   │   ├── ExplorerSidebar.tsx
│   │   ├── PlanSidebar.tsx
│   │   └── SearchSidebar.tsx
│   ├── views/
│   │   ├── StageMarkdownDocument.tsx
│   │   ├── ExplorerCodeView.tsx
│   │   └── OutputRuntimeView.tsx
│   └── modals/
├── data/mockData.ts
└── App.tsx`}</pre>
                    </div>
                  </section>

                  <hr className="border-white/[0.08]" />

                  {/* 4. User Stories */}
                  <section className="space-y-2">
                    <h2 className="font-sans text-[20px] font-semibold text-white tracking-[-0.015em]">4. User Stories</h2>
                    <ul className="list-disc pl-5 space-y-1.5 font-sans text-[15px] font-normal leading-[1.65] text-zinc-300">
                      <li><strong>US-01:</strong> As a developer, I want to review technical research before planning begins, so architecture decisions are grounded.</li>
                      <li><strong>US-02:</strong> As an engineer, I want explicit requirement IDs (R-01..R-05) traced to code files, so nothing is missed.</li>
                      <li><strong>US-03:</strong> As a tech lead, I want human approval gates to unlock downstream stages, preventing out-of-order hallucinations.</li>
                    </ul>
                  </section>

                  <hr className="border-white/[0.08]" />

                  {/* 5. ADRs */}
                  <section className="space-y-2">
                    <h2 className="font-sans text-[20px] font-semibold text-white tracking-[-0.015em]">5. Architectural Decision Records (ADRs)</h2>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left font-sans text-[13px] border-collapse">
                        <thead>
                          <tr className="border-b border-white/[0.12] text-zinc-400">
                            <th className="py-2 pr-3 font-semibold">ADR ID</th>
                            <th className="py-2 px-3 font-semibold">Decision</th>
                            <th className="py-2 px-3 font-semibold">Status</th>
                            <th className="py-2 pl-3 font-semibold">Rationale</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.06] text-zinc-300">
                          <tr>
                            <td className="py-2.5 pr-3 text-zinc-200 font-mono text-[12px] font-medium">ADR-01</td>
                            <td className="py-2.5 px-3 font-sans">Sequential Dependency DAG</td>
                            <td className="py-2.5 px-3 text-emerald-400 font-sans font-semibold">Accepted</td>
                            <td className="py-2.5 pl-3 text-zinc-400 font-sans">Prevents out-of-order hallucinations</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 pr-3 text-zinc-200 font-mono text-[12px] font-medium">ADR-02</td>
                            <td className="py-2.5 px-3 font-sans">In-Editor Markdown Spec</td>
                            <td className="py-2.5 px-3 text-emerald-400 font-sans font-semibold">Accepted</td>
                            <td className="py-2.5 pl-3 text-zinc-400 font-sans">High developer readability inside IDE</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 pr-3 text-zinc-200 font-mono text-[12px] font-medium">ADR-03</td>
                            <td className="py-2.5 px-3 font-sans">Dual View (Rendered/Raw)</td>
                            <td className="py-2.5 px-3 text-emerald-400 font-sans font-semibold">Accepted</td>
                            <td className="py-2.5 pl-3 text-zinc-400 font-sans">Enables raw markdown inspection</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
              )}

              {stage.id === 'ui-design' && (
                <div className="space-y-6 font-sans text-[15px] font-normal leading-[1.65]">
                  {/* 1. Color Palette Tokens */}
                  <section className="space-y-2">
                    <h2 className="font-sans text-[20px] font-semibold text-white tracking-[-0.015em]">1. Color Palette Tokens</h2>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left font-sans text-[13px] border-collapse">
                        <thead>
                          <tr className="border-b border-white/[0.12] text-zinc-400">
                            <th className="py-2 pr-3 font-semibold">Token</th>
                            <th className="py-2 px-3 font-semibold">Hex</th>
                            <th className="py-2 px-3 font-semibold">Role</th>
                            <th className="py-2 pl-3 font-semibold">Contrast vs #0b0b0e</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.06] text-zinc-300">
                          <tr>
                            <td className="py-2.5 pr-3 text-zinc-200 font-mono text-[12px] font-medium">--bg-app</td>
                            <td className="py-2.5 px-3 text-zinc-400 font-mono text-[12px]">#0b0b0e</td>
                            <td className="py-2.5 px-3 font-sans">Primary canvas</td>
                            <td className="py-2.5 pl-3 text-zinc-400 font-sans">Base</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 pr-3 text-zinc-200 font-mono text-[12px] font-medium">--surface-1</td>
                            <td className="py-2.5 px-3 text-zinc-400 font-mono text-[12px]">#101015</td>
                            <td className="py-2.5 px-3 font-sans">Container &amp; sidebars</td>
                            <td className="py-2.5 pl-3 text-zinc-400 font-sans">1.15:1</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 pr-3 text-zinc-200 font-mono text-[12px] font-medium">--accent-cyan</td>
                            <td className="py-2.5 px-3 text-zinc-400 font-mono text-[12px]">#00f2ff</td>
                            <td className="py-2.5 px-3 font-sans">Brand &amp; primary focus</td>
                            <td className="py-2.5 pl-3 text-emerald-400 font-sans font-semibold">14.8:1 (AAA)</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 pr-3 text-zinc-200 font-mono text-[12px] font-medium">--text-primary</td>
                            <td className="py-2.5 px-3 text-zinc-400 font-mono text-[12px]">#f4f4f6</td>
                            <td className="py-2.5 px-3 font-sans">Headings &amp; high-contrast</td>
                            <td className="py-2.5 pl-3 text-emerald-400 font-sans font-semibold">18.2:1 (AAA)</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>

                  <hr className="border-white/[0.08]" />

                  {/* 2. Typography Hierarchy */}
                  <section className="space-y-2">
                    <h2 className="font-sans text-[20px] font-semibold text-white tracking-[-0.015em]">2. Typography Scale</h2>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left font-sans text-[13px] border-collapse">
                        <thead>
                          <tr className="border-b border-white/[0.12] text-zinc-400">
                            <th className="py-2 pr-3 font-semibold">Level</th>
                            <th className="py-2 px-3 font-semibold">Family</th>
                            <th className="py-2 px-3 font-semibold">Size</th>
                            <th className="py-2 pl-3 font-semibold">Weight</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.06] text-zinc-300">
                          <tr>
                            <td className="py-2.5 pr-3 text-zinc-200 font-mono text-[12px] font-medium">H1</td>
                            <td className="py-2.5 px-3 font-sans">Geist Sans</td>
                            <td className="py-2.5 px-3 font-mono text-[12px]">32px (2rem)</td>
                            <td className="py-2.5 pl-3 font-sans">700 Bold</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 pr-3 text-zinc-200 font-mono text-[12px] font-medium">H2</td>
                            <td className="py-2.5 px-3 font-sans">Geist Sans</td>
                            <td className="py-2.5 px-3 font-mono text-[12px]">20px (1.25rem)</td>
                            <td className="py-2.5 pl-3 font-sans">600 SemiBold</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 pr-3 text-zinc-200 font-mono text-[12px] font-medium">Body</td>
                            <td className="py-2.5 px-3 font-sans">Geist Sans</td>
                            <td className="py-2.5 px-3 font-mono text-[12px]">15px (0.9375rem)</td>
                            <td className="py-2.5 pl-3 font-sans">400 Regular</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>

                  <hr className="border-white/[0.08]" />

                  {/* 3. Component Inventory */}
                  <section className="space-y-2">
                    <h2 className="font-sans text-[20px] font-semibold text-white tracking-[-0.015em]">3. Component Inventory</h2>
                    <ul className="space-y-1.5 text-zinc-300 font-sans text-[14px]">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                        <span><strong className="font-semibold text-white">TopBar</strong>: Single-line 3-zone header</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                        <span><strong className="font-semibold text-white">SideNav</strong>: Compact 48px activity icon rail</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                        <span><strong className="font-semibold text-white">PlanSidebar</strong>: Sequential pipeline stages navigation</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                        <span><strong className="font-semibold text-white">StageMarkdownDocument</strong>: Clean markdown specification reader</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                        <span><strong className="font-semibold text-white">MonacoEditor</strong>: High-performance code editor buffer</span>
                      </li>
                    </ul>
                  </section>
                </div>
              )}

              {stage.id === 'frontend' && (
                <div className="space-y-6 font-sans text-[15px] font-normal leading-[1.65]">
                  {/* 1. Summary */}
                  <section className="space-y-2">
                    <h2 className="font-sans text-[20px] font-semibold text-white tracking-[-0.015em]">1. Implementation Summary</h2>
                    <p className="font-sans text-[15px] font-normal leading-[1.65] text-zinc-300">
                      Full implementation of the AI-native developer workspace with sequential stage markdown documents, Monaco editor buffer, and live runtime execution.
                    </p>
                  </section>

                  <hr className="border-white/[0.08]" />

                  {/* 2. Traceability Matrix */}
                  <section className="space-y-2">
                    <h2 className="font-sans text-[20px] font-semibold text-white tracking-[-0.015em]">2. Requirements Traceability Matrix</h2>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left font-sans text-[13px] border-collapse">
                        <thead>
                          <tr className="border-b border-white/[0.12] text-zinc-400">
                            <th className="py-2 pr-3 font-semibold">Req ID</th>
                            <th className="py-2 px-3 font-semibold">Requirement</th>
                            <th className="py-2 px-3 font-semibold">Implementing Component</th>
                            <th className="py-2 pl-3 font-semibold">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.06] text-zinc-300">
                          <tr>
                            <td className="py-2.5 pr-3 text-zinc-200 font-mono text-[12px] font-medium">R-01</td>
                            <td className="py-2.5 px-3 font-sans">Project Prompt</td>
                            <td className="py-2.5 px-3 font-mono text-[12px] text-zinc-300">WelcomeOriginView.tsx</td>
                            <td className="py-2.5 pl-3 text-emerald-400 font-sans font-semibold">✓ Verified</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 pr-3 text-zinc-200 font-mono text-[12px] font-medium">R-02</td>
                            <td className="py-2.5 px-3 font-sans">Research Base</td>
                            <td className="py-2.5 px-3 font-mono text-[12px] text-zinc-300">specs/research.md</td>
                            <td className="py-2.5 pl-3 text-emerald-400 font-sans font-semibold">✓ Verified</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 pr-3 text-zinc-200 font-mono text-[12px] font-medium">R-03</td>
                            <td className="py-2.5 px-3 font-sans">Implementation Plan</td>
                            <td className="py-2.5 px-3 font-mono text-[12px] text-zinc-300">specs/planning.md</td>
                            <td className="py-2.5 pl-3 text-emerald-400 font-sans font-semibold">✓ Verified</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 pr-3 text-zinc-200 font-mono text-[12px] font-medium">R-04</td>
                            <td className="py-2.5 px-3 font-sans">UI Design Spec</td>
                            <td className="py-2.5 px-3 font-mono text-[12px] text-zinc-300">specs/ui-design.md</td>
                            <td className="py-2.5 pl-3 text-emerald-400 font-sans font-semibold">✓ Verified</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 pr-3 text-zinc-200 font-mono text-[12px] font-medium">R-05</td>
                            <td className="py-2.5 px-3 font-sans">Monaco Editor &amp; App</td>
                            <td className="py-2.5 px-3 font-mono text-[12px] text-zinc-300">ExplorerCodeView.tsx</td>
                            <td className="py-2.5 pl-3 text-emerald-400 font-sans font-semibold">✓ Verified</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>

                  <hr className="border-white/[0.08]" />

                  {/* 3. File Manifest */}
                  <section className="space-y-2">
                    <h2 className="font-sans text-[20px] font-semibold text-white tracking-[-0.015em]">3. Generated Code Manifest</h2>
                    <div className="bg-[#09090c] border border-white/[0.08] rounded-lg p-3 font-mono text-[12px]">
                      <pre className="text-zinc-300 font-mono text-[12px]">{`src/
├── components/
│   ├── layout/TopBar.tsx, SideNav.tsx, StatusBar.tsx
│   ├── sidebars/ExplorerSidebar.tsx, PlanSidebar.tsx, SearchSidebar.tsx, AgentsSidebar.tsx
│   ├── views/StageMarkdownDocument.tsx, ExplorerCodeView.tsx, OutputRuntimeView.tsx, WelcomeOriginView.tsx
│   └── modals/SettingsModal.tsx, VersionHistoryModal.tsx, DeployModal.tsx
├── specs/research.md, planning.md, ui-design.md, frontend.md
└── App.tsx`}</pre>
                    </div>
                  </section>
                </div>
              )}

              <hr className="border-white/[0.1] my-5" />

              {/* Validation Checkpoints */}
              <section className="space-y-2.5">
                <h2 className="font-sans text-[20px] font-semibold text-white tracking-[-0.015em] flex items-center gap-2">
                  <span>Validation</span>
                </h2>
                
                <div className="space-y-1.5 font-sans text-[14px] text-zinc-300">
                  {(stage?.validationReport?.checks || []).map((c) => (
                    <div key={c.id} className="flex items-center gap-2">
                      <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                      <span><strong className="font-medium text-white">{c.label}</strong>: {c.detail}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-1 font-sans text-[13px]">
                  <strong className="text-emerald-400 font-semibold">
                    Validation: PASSED ({(stage?.validationReport?.checks || []).length}/{(stage?.validationReport?.checks || []).length} checks)
                  </strong>
                </div>
              </section>

              <hr className="border-white/[0.1] my-5" />

              {/* Approval Gate Section */}
              <section className="space-y-3 pt-1">
                <h2 className="font-sans text-[20px] font-semibold text-white tracking-[-0.015em]">Approval Gate</h2>

                {isLocked ? (
                  <div className="p-3.5 rounded-xl bg-[#14141c] border border-zinc-700/60 flex items-center gap-3 font-sans">
                    <Lock size={16} className="text-zinc-500" />
                    <div>
                      <div className="text-[13px] font-semibold text-zinc-300">
                        This stage is locked
                      </div>
                      <div className="text-[12px] text-zinc-500 font-normal">
                        Approval of prior sequential stages is required to unlock this document.
                      </div>
                    </div>
                  </div>
                ) : isApproved ? (
                  <div className="space-y-3 font-sans">
                    <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-emerald-200 text-[13px] flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <CheckCircle2 size={16} className="text-emerald-400" />
                        <div>
                          <strong className="font-semibold text-emerald-300">Stage Approved</strong>
                          <p className="text-[12px] text-zinc-400 font-normal">
                            {nextStage ? `Inputs verified and provided as foundation for ${nextStage.name}.` : 'Final implementation validated and ready for production.'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 font-sans text-[12px]">
                        <button
                          onClick={() => setShowFeedbackInput((prev) => !prev)}
                          className="px-2.5 py-1 rounded bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 border border-white/[0.08] cursor-pointer transition-colors font-medium"
                        >
                          Request Changes
                        </button>

                        {nextStageId && (
                          <button
                            onClick={() => onSelectStage(nextStageId)}
                            className="px-3 py-1 rounded bg-cyan-400 hover:bg-cyan-300 text-cyan-950 font-semibold flex items-center gap-1 cursor-pointer transition-all shadow-sm"
                          >
                            <span>Open {nextStage?.name}</span>
                            <ArrowRight size={12} />
                          </button>
                        )}

                        {!nextStageId && (
                          <button
                            onClick={() => {
                              if (onSelectFileInEditor) {
                                onSelectFileInEditor('src/App.tsx');
                              } else if (onOpenDeploy) {
                                onOpenDeploy();
                              }
                            }}
                            className="px-3 py-1 rounded bg-cyan-400 hover:bg-cyan-300 text-cyan-950 font-semibold flex items-center gap-1 cursor-pointer transition-all shadow-sm"
                          >
                            <span>Open Code Editor</span>
                            <Code2 size={12} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 font-sans">
                    <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-400/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="text-[13px] font-semibold text-cyan-200">
                          Awaiting Developer Review
                        </div>
                        <div className="text-[12px] text-zinc-400 font-normal">
                          Review this specification. Once approved, it serves as the input context for {nextStage ? nextStage.name : 'deployment'}.
                        </div>
                      </div>

                      <div className="flex items-center gap-2 font-sans text-[13px] shrink-0">
                        <button
                          onClick={() => setShowFeedbackInput((prev) => !prev)}
                          className="px-3 py-1.5 rounded-lg bg-[#181822] hover:bg-[#20202c] text-zinc-300 border border-white/[0.1] cursor-pointer transition-colors font-medium"
                        >
                          Request Changes
                        </button>
                        <button
                          onClick={handleApprove}
                          className="px-4 py-1.5 rounded-lg bg-[#00f2ff] hover:bg-cyan-300 text-[#042f2e] font-semibold cursor-pointer transition-all shadow-[0_0_12px_rgba(0,242,255,0.25)] flex items-center gap-1.5"
                        >
                          <CheckCircle2 size={13} />
                          <span>Approve Stage</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Request Changes Collapsible Input */}
                {showFeedbackInput && (
                  <form onSubmit={handleSubmitFeedback} className="p-3 bg-[#121218] border border-white/[0.08] rounded-xl space-y-2 font-sans">
                    <label className="text-[12px] font-medium text-zinc-300 block">
                      Developer feedback (will create v{stage.currentVersion + 1} and re-execute stage agent):
                    </label>
                    <textarea
                      value={feedbackText}
                      onChange={(e) => setFeedbackText(e.target.value)}
                      placeholder="e.g. Please refine the tech stack to include Monaco language worker or add R-06 constraint..."
                      rows={2}
                      className="w-full bg-[#181822] border border-white/[0.1] text-[13px] font-sans text-zinc-200 p-2 rounded-lg outline-none focus:border-cyan-400 transition-colors"
                    />
                    <div className="flex justify-end gap-2 text-[12px] font-sans">
                      <button
                        type="button"
                        onClick={() => setShowFeedbackInput(false)}
                        className="px-2.5 py-1 rounded text-zinc-400 hover:text-zinc-200 font-medium"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-3 py-1 rounded bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-400/30 font-semibold cursor-pointer"
                      >
                        Submit Directive &amp; Re-run
                      </button>
                    </div>
                  </form>
                )}
              </section>
            </article>
          )}
        </div>
      </div>

      {/* Version History Drawer */}
      <VersionHistoryDrawer
        stage={stage}
        isOpen={isVersionDrawerOpen}
        onClose={() => setIsVersionDrawerOpen(false)}
      />
    </div>
  );
};
