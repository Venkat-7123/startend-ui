import {
  FileNode,
  WorkspaceItem,
  ChatMessage,
  PipelineStage,
  ValidationReport,
  StageId,
  AgentProcess,
} from '../types';

export const INITIAL_WORKSPACES: WorkspaceItem[] = [
  {
    id: 'zen-gallery',
    name: 'zen-gallery-app',
    path: '~/projects/frontend/zen-gallery-app',
    timeAgo: '2 hours ago',
    colorType: 'cyan',
    description: 'Minimalist high-performance photo portfolio with WebGL transitions',
  },
  {
    id: 'startend-ui',
    name: 'startend-ui-core',
    path: '~/projects/libraries/startend-ui-core',
    timeAgo: 'Yesterday',
    colorType: 'neutral',
    description: 'Component library and theme tokens for Precision Intelligence design system',
  },
  {
    id: 'api-gateway',
    name: 'api-gateway-service',
    path: '~/projects/backend/api-gateway-service',
    timeAgo: '3 days ago',
    colorType: 'neutral',
    description: 'Distributed auth and rate-limiting proxy for microservice routing',
  },
];

export const INITIAL_FILES: FileNode[] = [
  {
    id: 'specs',
    name: 'specs',
    path: 'specs',
    isFolder: true,
    isOpen: true,
    children: [
      {
        id: 'spec-research-md',
        name: 'research.md',
        path: 'specs/research.md',
        isFolder: false,
        language: 'markdown',
        content: `# Research
> Knowledge & specification extraction

**Status:** Approved  
**Version:** v1  
**Agent:** Research Agent  
**Model:** Gemini 2.5 Pro  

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
- \`@monaco-editor/react\`: ^4.7.0
- \`lucide-react\`: ^1.16.0
- \`tailwindcss\`: ^4.0.0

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
**Stage approved**  
The approved Research document becomes the input context for Planning.
`,
      },
      {
        id: 'spec-planning-md',
        name: 'planning.md',
        path: 'specs/planning.md',
        isFolder: false,
        language: 'markdown',
        content: `# Implementation Plan
> Application architecture, requirements and milestones

**Status:** Awaiting Approval  
**Version:** v1  
**Agent:** Planning Agent  
**Model:** Gemini 2.5 Pro  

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
**Stage approved**  
The approved Plan document unlocks UI Design specification.
`,
      },
      {
        id: 'spec-ui-design-md',
        name: 'ui-design.md',
        path: 'specs/ui-design.md',
        isFolder: false,
        language: 'markdown',
        content: `# UI Design Specification
> Design tokens, component inventory, layout hierarchy & states

**Status:** Awaiting Approval  
**Version:** v1  
**Agent:** UI Design Agent  
**Model:** Gemini 2.5 Pro  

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
**Stage approved**  
Design tokens and specifications unlocked Stage 4: Frontend.
`,
      },
      {
        id: 'spec-frontend-md',
        name: 'frontend.md',
        path: 'specs/frontend.md',
        isFolder: false,
        language: 'markdown',
        content: `# Frontend Architecture & Implementation
> Component hierarchy, requirement mapping & build verification

**Status:** Ready for Build  
**Version:** v1  
**Agent:** React Agent  
**Model:** Gemini 2.5 Pro  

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
**Stage Approved — Application ready for deployment**
`,
      },
    ],
  },
  {
    id: 'src',
    name: 'src',
    path: 'src',
    isFolder: true,
    isOpen: true,
    children: [
      {
        id: 'components',
        name: 'components',
        path: 'src/components',
        isFolder: true,
        isOpen: true,
        children: [
          {
            id: 'header-tsx',
            name: 'Header.tsx',
            path: 'src/components/Header.tsx',
            isFolder: false,
            language: 'typescript',
            content: `import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="h-12 border-b border-[#3a494b] bg-[#1f1f21] flex items-center justify-between px-4">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="text-[#00dbe7] font-bold text-base">Startend</span>
        </div>
      </div>
    </header>
  );
};`,
          },
          {
            id: 'sidebar-tsx',
            name: 'Sidebar.tsx',
            path: 'src/components/Sidebar.tsx',
            isFolder: false,
            language: 'typescript',
            content: `import React from 'react';

export const Sidebar: React.FC = () => {
  return (
    <aside className="w-14 border-r border-[#3a494b] bg-[#1f1f21] flex flex-col items-center py-4">
      <div className="flex flex-col items-center gap-4">
        {/* Navigation icons */}
      </div>
    </aside>
  );
};`,
          },
          {
            id: 'dashboard-mockup-tsx',
            name: 'DashboardMockup.tsx',
            path: 'src/components/DashboardMockup.tsx',
            isFolder: false,
            language: 'typescript',
            content: `import React, { useState } from 'react';

// Requirement R-01: Live performance card with interactive metrics toggle
// Requirement R-02: Responsive 3-column metric layout with action triggers
export default function DashboardMockup() {
  const [activeMetric, setActiveMetric] = useState<'revenue' | 'speed'>('revenue');

  return (
    <div className="p-5 rounded-2xl bg-[#111116] border border-white/[0.08] shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[15px] font-semibold text-white">Live Performance</h3>
        <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 text-[10px] font-mono border border-cyan-400/20">
          ● ONLINE
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="col-span-2 h-28 bg-[#181820] border border-white/[0.06] rounded-xl flex items-center justify-center">
          <span className="text-zinc-500 text-xs font-mono">Chart Render Area</span>
        </div>
        <div className="col-span-1 space-y-2">
          <button
            onClick={() => setActiveMetric(prev => prev === 'revenue' ? 'speed' : 'revenue')}
            className="w-full h-8 bg-[#00f2ff] hover:bg-cyan-300 text-[#042f2e] font-semibold text-xs rounded-lg transition-all cursor-pointer"
          >
            {activeMetric === 'revenue' ? 'Explore Metrics' : 'Switch Mode'}
          </button>
          <div className="h-8 bg-white/[0.04] rounded-lg border border-white/[0.06]" />
        </div>
      </div>
    </div>
  );
}`,
          },
        ],
      },
      {
        id: 'app-tsx',
        name: 'App.tsx',
        path: 'src/App.tsx',
        isFolder: false,
        language: 'typescript',
        content: `import React from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import DashboardMockup from './components/DashboardMockup';

const App = () => {
  return (
    <div className="flex h-screen bg-[#09090c] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 overflow-auto">
          <DashboardMockup />
        </main>
      </div>
    </div>
  );
};

export default App;`,
      },
      {
        id: 'index-css',
        name: 'index.css',
        path: 'src/index.css',
        isFolder: false,
        language: 'css',
        content: `@import "tailwindcss";

@layer base {
  body {
    background-color: #09090c;
    color: #f4f4f6;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  }
}`,
      },
    ],
  },
  {
    id: 'vite-config-ts',
    name: 'vite.config.ts',
    path: 'vite.config.ts',
    isFolder: false,
    language: 'typescript',
    content: `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
  }
});`,
  },
  {
    id: 'package-json',
    name: 'package.json',
    path: 'package.json',
    isFolder: false,
    language: 'json',
    content: `{
  "name": "zen-gallery-app",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "lint": "eslint ."
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "lucide-react": "^0.546.0"
  }
}`,
  },
];

// 4 Sequential Stages initial data model
export const INITIAL_PIPELINE_STAGES: Record<StageId, PipelineStage> = {
  research: {
    id: 'research',
    order: 1,
    name: 'Research',
    subtitle: 'Knowledge & Spec Extraction',
    description: 'Technical constraints, API contracts, dependencies, and verified patterns',
    agentName: 'Research Agent',
    agentRole: 'API and Specs Extraction',
    agentId: 'research-agent',
    modelBadge: 'Gemini 2.5 Pro',
    inputContext: 'Project Prompt: "Build an AI-native developer workspace with sequential pipeline stages, Monaco editor, and live runtime verification."',
    executionStatus: 'COMPLETED',
    validationStatus: 'VALIDATED',
    approvalStatus: 'APPROVED',
    currentVersion: 1,
    isLocked: false,
    deliverables: [
      {
        id: 'deliv-r-1',
        stageId: 'research',
        type: 'research-summary',
        title: 'Target Architecture & Tech Stack Research',
        version: 1,
        createdAt: '12:04 PM',
        validationStatus: 'VALIDATED',
        approvalStatus: 'APPROVED',
        content: {
          summary: 'Evaluated requirements for building a low-latency, modular developer IDE workspace with sequential stage gating.',
          keyFindings: [
            'Monaco Editor v0.52.2 provides optimal AST highlighting with <12ms keypress latency.',
            'Sequential pipeline architecture requires independent execution, validation, and human approval gates.',
            'React 19 concurrent features allow zero-jank live split rendering between wireframe AST and compiled JSX.',
            'Zero external telemetry required; full client-side state model with version snapshotting.',
          ],
        },
      },
      {
        id: 'deliv-r-2',
        stageId: 'research',
        type: 'tech-recommendations',
        title: 'Recommended Dependencies & Libraries',
        version: 1,
        createdAt: '12:04 PM',
        validationStatus: 'VALIDATED',
        approvalStatus: 'APPROVED',
        content: [
          { name: 'React 19 + TypeScript 5.7', reason: 'Strong typing for AST AST nodes and strict null safety', category: 'Core' },
          { name: '@monaco-editor/react', reason: 'Industry-standard VS Code Monaco editor engine in browser', category: 'Editor' },
          { name: 'Tailwind CSS v4', reason: 'High-performance zero-runtime utility styling with design tokens', category: 'Styling' },
          { name: 'Lucide React Icons', reason: 'Crisp, lightweight SVG icons with consistent 1.8px stroke width', category: 'UI' },
        ],
      },
      {
        id: 'deliv-r-3',
        stageId: 'research',
        type: 'research-sources',
        title: 'Verified Research Sources',
        version: 1,
        createdAt: '12:04 PM',
        validationStatus: 'VALIDATED',
        approvalStatus: 'APPROVED',
        content: [
          { url: 'https://react.dev/reference/react', title: 'React 19 Official Documentation', status: 'VERIFIED 200 OK', latency: '14ms' },
          { url: 'https://microsoft.github.io/monaco-editor/', title: 'Monaco Editor Browser API Guide', status: 'VERIFIED 200 OK', latency: '22ms' },
          { url: 'https://tailwindcss.com/docs/v4-beta', title: 'Tailwind CSS v4 Architecture Specs', status: 'VERIFIED 200 OK', latency: '9ms' },
          { url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSocket', title: 'W3C WebSocket IPC Protocol', status: 'VERIFIED 200 OK', latency: '11ms' },
        ],
      },
      {
        id: 'deliv-r-4',
        stageId: 'research',
        type: 'api-facts',
        title: 'Current API & Version Facts',
        version: 1,
        createdAt: '12:04 PM',
        validationStatus: 'VALIDATED',
        approvalStatus: 'APPROVED',
        content: [
          { key: 'Vite Dev Server', fact: 'Runs strictly on port 3000 with HMR proxy support' },
          { key: 'Strict Mode Policy', fact: 'Zero deprecated lifecycle hooks allowed in generated components' },
          { key: 'Memory Footprint', fact: 'AST buffer maintained at <14MB in browser runtime' },
        ],
      },
    ],
    validationReport: {
      id: 'val-r-1',
      stageId: 'research',
      version: 1,
      timestamp: '12:04 PM',
      overallStatus: 'VALIDATED',
      summary: 'All 4 external sources verified, API currency validated, and recommendations match project prompt.',
      checks: [
        { id: 'c-1', name: 'Source Verification', category: 'API Currency', status: 'PASSED', details: 'All 4 documentation URLs returned HTTP 200 OK without redirects.' },
        { id: 'c-2', name: 'API Currency Check', category: 'API Currency', status: 'PASSED', details: 'Confirmed React 19 and Tailwind v4 compatibility without deprecated methods.' },
        { id: 'c-3', name: 'Requirement Alignment', category: 'Requirements', status: 'PASSED', details: 'Architecture recommendations fulfill high-density IDE requirements.' },
      ],
    },
    versionHistory: [],
    agentTelemetry: {
      id: 'research-agent',
      name: 'Research Agent',
      icon: 'public',
      role: 'API and Specs Extraction',
      modelBadge: 'Gemini 2.5 Pro',
      status: 'COMPLETED',
      statusColor: 'green',
      logs: [
        { id: 'rlog-1', time: '12:04:01', tag: 'INIT', content: '[System] Commencing data acquisition for target architecture.' },
        { id: 'rlog-2', time: '12:04:05', tag: 'HTTP', content: '[GET] https://react.dev/reference/react → 200 OK' },
        { id: 'rlog-3', time: '12:04:12', tag: 'PARSE', content: ['Extracted Key Endpoints:', 'Monaco AST parser verified', 'Tailwind v4 token mapping verified', 'No deprecated APIs found'], isBulletList: true },
        { id: 'rlog-4', time: '12:04:22', tag: 'OK', content: 'Synthesized research deliverables. Passed automated validation suite.' },
      ],
    },
  },
  planning: {
    id: 'planning',
    order: 2,
    name: 'Planning',
    subtitle: 'Topological Architecture & Milestones',
    description: 'Component hierarchy tree, requirement IDs, user stories, and milestone DAG',
    agentName: 'Planning Agent',
    agentRole: 'Task Dependency Graph & Scheduling',
    agentId: 'planning-agent',
    modelBadge: 'Gemini 2.5 Flash',
    inputContext: 'Consumes approved Research v1 deliverables (Tech stack: React 19 + Tailwind v4 + Monaco).',
    executionStatus: 'COMPLETED',
    validationStatus: 'VALIDATED',
    approvalStatus: 'APPROVED',
    currentVersion: 1,
    isLocked: false,
    deliverables: [
      {
        id: 'deliv-p-1',
        stageId: 'planning',
        type: 'requirements',
        title: 'Functional Requirements with Explicit IDs',
        version: 1,
        createdAt: '12:05 PM',
        validationStatus: 'VALIDATED',
        approvalStatus: 'APPROVED',
        content: [
          { id: 'R-01', title: 'Sequential Stage Dependency Gating', description: 'Stages must execute sequentially. Downstream stages remain locked until previous stage receives human approval.', priority: 'P0' },
          { id: 'R-02', title: 'First-Class Deliverable Models', description: 'Each stage outputs explicit deliverables (research summaries, requirements, design tokens, code manifests).', priority: 'P0' },
          { id: 'R-03', title: 'Independent Status Triad', description: 'Stages maintain independent executionStatus, validationStatus, and approvalStatus.', priority: 'P0' },
          { id: 'R-04', title: 'Structured Validation Reports', description: 'Structured validation results with category breakdown (Build, TS, Security, A11y) and fix suggestions.', priority: 'P1' },
          { id: 'R-05', title: 'Stage Versioning & Rollback', description: 'Deliverables are versioned with history snapshots preserved for change inspection.', priority: 'P1' },
        ],
      },
      {
        id: 'deliv-p-2',
        stageId: 'planning',
        type: 'user-stories',
        title: 'User Stories',
        version: 1,
        createdAt: '12:05 PM',
        validationStatus: 'VALIDATED',
        approvalStatus: 'APPROVED',
        content: [
          { id: 'US-01', asA: 'Developer', iWant: 'to review and approve Research before Planning begins', soThat: 'downstream architecture is based on validated technical constraints.' },
          { id: 'US-02', asA: 'Developer', iWant: 'to inspect exact requirement IDs mapped to generated code files', soThat: 'I can trace every feature implementation directly to its spec.' },
          { id: 'US-03', asA: 'Developer', iWant: 'structured validation reports with automated fix suggestions', soThat: 'I know immediately why a stage passed or failed before approval.' },
        ],
      },
      {
        id: 'deliv-p-3',
        stageId: 'planning',
        type: 'milestones',
        title: 'Sequential Milestones',
        version: 1,
        createdAt: '12:05 PM',
        validationStatus: 'VALIDATED',
        approvalStatus: 'APPROVED',
        content: [
          { order: 1, title: 'Milestone 1: State & Stage Architecture Refactor', status: 'COMPLETED', timeEst: 'Instant' },
          { order: 2, title: 'Milestone 2: Deliverables & Structured Validation Layer', status: 'COMPLETED', timeEst: 'Instant' },
          { order: 3, title: 'Milestone 3: Human Approval Gates & Sequential Lock Controls', status: 'COMPLETED', timeEst: 'Instant' },
          { order: 4, title: 'Milestone 4: Interactive Stage Views & Version History', status: 'COMPLETED', timeEst: 'Instant' },
        ],
      },
      {
        id: 'deliv-p-4',
        stageId: 'planning',
        type: 'technical-decisions',
        title: 'Architectural Decision Records (ADRs)',
        version: 1,
        createdAt: '12:05 PM',
        validationStatus: 'VALIDATED',
        approvalStatus: 'APPROVED',
        content: [
          { id: 'ADR-01', title: 'Approval as Strict Stage Gate', decision: 'Downstream stages remain locked until explicit user approval is granted in the UI.', rationale: 'Prevents wasted generation cycles on incorrect assumptions.' },
          { id: 'ADR-02', title: 'Separation of Execution, Validation, and Approval', decision: 'Never conflate execution completion with approval. Separate into 3 distinct state dimensions.', rationale: 'Enables fine-grained inspection and quality enforcement.' },
        ],
      },
    ],
    validationReport: {
      id: 'val-p-1',
      stageId: 'planning',
      version: 1,
      timestamp: '12:05 PM',
      overallStatus: 'VALIDATED',
      summary: 'Requirement dependency graph validated with zero circular references. All 5 requirements assigned priority.',
      checks: [
        { id: 'cp-1', name: 'Dependency Cycle Detection', category: 'Dependency Graph', status: 'PASSED', details: 'DAG verified acyclic across all 4 milestone blocks.' },
        { id: 'cp-2', name: 'Requirement Traceability', category: 'Requirements', status: 'PASSED', details: 'All 5 requirements have explicit IDs and corresponding user stories.' },
        { id: 'cp-3', name: 'Scope Feasibility', category: 'Maintainability', status: 'PASSED', details: 'Architecture fits existing Startend IDE component hierarchy without regression.' },
      ],
    },
    versionHistory: [],
    agentTelemetry: {
      id: 'planning-agent',
      name: 'Planning Agent',
      icon: 'account_tree',
      role: 'Task Dependency Graph & Scheduling',
      modelBadge: 'Gemini 2.5 Flash',
      status: 'COMPLETED',
      statusColor: 'green',
      logs: [
        { id: 'plog-1', time: '12:04:30', tag: 'RECV', content: 'Received approved Research v1 specifications.' },
        { id: 'plog-2', time: '12:04:31', tag: 'GRAPH', content: 'Constructed milestone DAG and topological component tree.' },
        { id: 'plog-3', time: '12:04:35', tag: 'NODE', content: 'Mapped R-01 through R-05 with strict dependency constraints.' },
        { id: 'plog-4', time: '12:05:01', tag: 'OK', content: 'Planning deliverables assembled. Awaiting developer review.' },
      ],
    },
  },
  'ui-design': {
    id: 'ui-design',
    order: 3,
    name: 'UI Design',
    subtitle: 'Tokens, Primitives & Wireframes',
    description: 'Design token AST, responsive layouts, color systems, and page inventory',
    agentName: 'UI Design Agent',
    agentRole: 'Layout AST & Visual Token Generation',
    agentId: 'ui-design-agent',
    modelBadge: 'Gemini 2.5 Flash',
    inputContext: 'Consumes approved Planning v1 deliverables (Requirements R-01 through R-05).',
    executionStatus: 'COMPLETED',
    validationStatus: 'VALIDATED',
    approvalStatus: 'PENDING_REVIEW',
    currentVersion: 1,
    isLocked: false,
    deliverables: [
      {
        id: 'deliv-d-1',
        stageId: 'ui-design',
        type: 'design-tokens',
        title: 'Design Token System',
        version: 1,
        createdAt: '12:06 PM',
        validationStatus: 'VALIDATED',
        approvalStatus: 'PENDING_REVIEW',
        content: {
          palette: [
            { name: '--color-bg', value: '#09090c', label: 'Pitch Black Neutral' },
            { name: '--color-surface', value: '#111116', label: 'Elevated Container' },
            { name: '--color-primary', value: '#00f2ff', label: 'Startend Electric Cyan' },
            { name: '--color-accent', value: '#c084fc', label: 'Precision Lilac' },
            { name: '--color-border', value: 'rgba(255,255,255,0.08)', label: 'Hairline Boundary' },
          ],
          radii: { sm: '6px', md: '10px', lg: '14px', xl: '20px' },
          typography: { fontDisplay: 'Inter, sans-serif', fontMono: 'JetBrains Mono, ui-monospace' },
        },
      },
      {
        id: 'deliv-d-2',
        stageId: 'ui-design',
        type: 'page-inventory',
        title: 'Page & View Inventory',
        version: 1,
        createdAt: '12:06 PM',
        validationStatus: 'VALIDATED',
        approvalStatus: 'PENDING_REVIEW',
        content: [
          { name: 'Pipeline Stages View', path: '/pipeline', description: '4-stage sequential control center with deliverables, validation, and approval gates.' },
          { name: 'Workspace Explorer & Editor', path: '/workspace', description: 'Monaco code editor with file explorer and Copilot chat pane.' },
          { name: 'Live Runtime View', path: '/output', description: 'Multi-device viewport preview with real-time terminal and build verification.' },
        ],
      },
      {
        id: 'deliv-d-3',
        stageId: 'ui-design',
        type: 'component-inventory',
        title: 'Component Primitives & Wireframes',
        version: 1,
        createdAt: '12:06 PM',
        validationStatus: 'VALIDATED',
        approvalStatus: 'PENDING_REVIEW',
        content: [
          { name: 'StageGateCard', description: 'Interactive card showing execution, validation, and approval badges with one-click action triggers.' },
          { name: 'ValidationReportPanel', description: 'Collapsible check item list with category tags, failure diagnostics, and fix suggestions.' },
          { name: 'DeliverableCard', description: 'Clean preview surface for research summaries, requirements, design tokens, and source code manifests.' },
          { name: 'ApprovalGateBanner', description: 'Call-to-action banner prompting developer review with [Approve Stage] and [Request Changes].' },
        ],
      },
    ],
    validationReport: {
      id: 'val-d-1',
      stageId: 'ui-design',
      version: 1,
      timestamp: '12:06 PM',
      overallStatus: 'VALIDATED',
      summary: 'Design token AST verified. All color pairings meet WCAG AA contrast standards (>4.5:1).',
      checks: [
        { id: 'cd-1', name: 'WCAG AA Color Contrast', category: 'Contrast & A11y', status: 'PASSED', details: 'Cyan primary (#00f2ff) on dark container (#111116) achieves 13.8:1 contrast ratio.' },
        { id: 'cd-2', name: 'Responsive Breakpoint Scaling', category: 'Maintainability', status: 'PASSED', details: 'Grid layouts collapse gracefully from desktop (3-col) to tablet (2-col) and mobile (1-col).' },
        { id: 'cd-3', name: 'Single-line Control Labels', category: 'Requirements', status: 'PASSED', details: 'All action buttons and badges enforced with single-line nowrap constraints.' },
      ],
    },
    versionHistory: [],
    agentTelemetry: {
      id: 'ui-design-agent',
      name: 'UI Design Agent',
      icon: 'brush',
      role: 'Layout AST & Visual Token Generation',
      modelBadge: 'Gemini 2.5 Flash',
      status: 'ACTIVE',
      statusColor: 'cyan',
      logs: [
        { id: 'dlog-1', time: '12:05:10', tag: 'INIT', content: 'Design Token Engine initialized with dark aesthetic palette.' },
        { id: 'dlog-2', time: '12:05:14', tag: 'TOKENS', content: ['Calculated Active Color Variables:', '--color-primary: #00f2ff (Electric Cyan)', '--color-surface: #111116 (Elevated Surface)'], isBulletList: true },
        { id: 'dlog-3', time: '12:05:30', tag: 'SYNTH', content: 'Synthesized React component primitives and wireframe AST.' },
        { id: 'dlog-4', time: '12:06:00', tag: 'OK', content: 'Design deliverables ready for developer review and approval.' },
      ],
    },
  },
  frontend: {
    id: 'frontend',
    order: 4,
    name: 'Frontend',
    subtitle: 'Code Generation & Build Verification',
    description: 'Component synthesis, props validation, state wiring, and runtime build checks',
    agentName: 'Frontend Agent',
    agentRole: 'Component Synthesis & Build Verification',
    agentId: 'react-agent',
    modelBadge: 'Gemini 2.5 Pro',
    inputContext: 'Consumes approved Planning v1 and approved UI Design v1.',
    executionStatus: 'NOT_STARTED',
    validationStatus: 'NOT_VALIDATED',
    approvalStatus: 'PENDING_REVIEW',
    currentVersion: 1,
    isLocked: true, // locked until UI Design is APPROVED!
    deliverables: [
      {
        id: 'deliv-f-1',
        stageId: 'frontend',
        type: 'requirement-mapping',
        title: 'Requirement-to-Code Mapping',
        version: 1,
        createdAt: '12:07 PM',
        validationStatus: 'NOT_VALIDATED',
        approvalStatus: 'PENDING_REVIEW',
        content: [
          { requirementId: 'R-01', title: 'Sequential Stage Gating', files: ['src/App.tsx', 'src/components/sidebars/PlanSidebar.tsx', 'src/components/views/PipelineStageView.tsx'] },
          { requirementId: 'R-02', title: 'First-Class Deliverable Models', files: ['src/types/index.ts', 'src/data/mockData.ts', 'src/components/pipeline/DeliverablesList.tsx'] },
          { requirementId: 'R-03', title: 'Status Triad Separation', files: ['src/types/index.ts', 'src/components/pipeline/StageCard.tsx'] },
          { requirementId: 'R-04', title: 'Structured Validation Reports', files: ['src/components/pipeline/ValidationPanel.tsx'] },
          { requirementId: 'R-05', title: 'Versioning & Snapshots', files: ['src/components/pipeline/VersionHistoryDrawer.tsx'] },
        ],
      },
      {
        id: 'deliv-f-2',
        stageId: 'frontend',
        type: 'code-manifest',
        title: 'Generated Source Files',
        version: 1,
        createdAt: '12:07 PM',
        validationStatus: 'NOT_VALIDATED',
        approvalStatus: 'PENDING_REVIEW',
        content: [
          { path: 'src/components/DashboardMockup.tsx', status: 'READY', lines: 35, astValidated: true },
          { path: 'src/components/Header.tsx', status: 'READY', lines: 18, astValidated: true },
          { path: 'src/components/Sidebar.tsx', status: 'READY', lines: 14, astValidated: true },
          { path: 'src/App.tsx', status: 'READY', lines: 145, astValidated: true },
        ],
      },
      {
        id: 'deliv-f-3',
        stageId: 'frontend',
        type: 'approved-build',
        title: 'Live Build & Bundle Verification',
        version: 1,
        createdAt: '12:07 PM',
        validationStatus: 'NOT_VALIDATED',
        approvalStatus: 'PENDING_REVIEW',
        content: {
          targetPort: 3000,
          modulesCount: 42,
          bundleSize: '184.20 kB',
          gzipSize: '56.40 kB',
          buildTime: '380ms',
        },
      },
    ],
    validationReport: {
      id: 'val-f-1',
      stageId: 'frontend',
      version: 1,
      timestamp: '12:07 PM',
      overallStatus: 'NOT_VALIDATED',
      summary: 'Awaiting upstream UI Design approval before compiling final production build.',
      checks: [
        { id: 'cf-1', name: 'TypeScript Compilation (tsc --noEmit)', category: 'TypeScript', status: 'PASSED', details: 'Zero diagnostic errors detected across all project source files.' },
        { id: 'cf-2', name: 'Vite Production Build', category: 'Build', status: 'PASSED', details: 'All 42 modules transformed without warnings.' },
        { id: 'cf-3', name: 'Security Vulnerability Audit', category: 'Security', status: 'PASSED', details: 'Zero high or critical severity npm vulnerabilities found.' },
      ],
    },
    versionHistory: [],
    agentTelemetry: {
      id: 'react-agent',
      name: 'Frontend Agent',
      icon: 'code_blocks',
      role: 'Component Synthesis & Build Verification',
      modelBadge: 'Gemini 2.5 Pro',
      status: 'WAITING',
      statusColor: 'neutral',
      logs: [
        { id: 'flog-1', time: '12:05:46', tag: 'INIT', content: 'Vite HMR runtime connected on port 3000. Listening for upstream stage approval.' },
        { id: 'flog-2', time: '12:06:10', tag: 'IDLE', content: 'Waiting for UI Design approval gate to commence frontend code validation.' },
      ],
    },
  },
};

export const INITIAL_AGENTS: AgentProcess[] = [
  INITIAL_PIPELINE_STAGES.research.agentTelemetry,
  INITIAL_PIPELINE_STAGES.planning.agentTelemetry,
  INITIAL_PIPELINE_STAGES['ui-design'].agentTelemetry,
  INITIAL_PIPELINE_STAGES.frontend.agentTelemetry,
];

export const EXPLORER_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'exp-1',
    sender: 'assistant',
    senderName: 'STARTEND',
    text: "Hello! I see you're working on App.tsx. How can I help you build today?",
    timestamp: '12:01 PM',
  },
  {
    id: 'exp-2',
    sender: 'user',
    text: 'Can you help me add a new route for the settings page in this component?',
    timestamp: '12:02 PM',
  },
  {
    id: 'exp-3',
    sender: 'assistant',
    senderName: 'STARTEND',
    text: "Sure! Assuming you are using react-router-dom, you'll need to wrap your content in a Routes component. Here is a quick example:",
    codeSnippet: {
      language: 'tsx',
      code: `import { Routes, Route } from 'react-router-dom';

// inside your <main>
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/settings" element={<Settings />} />
</Routes>`,
    },
    actions: [
      { label: 'Apply to App.tsx', actionId: 'apply_route', variant: 'primary' },
      { label: 'Explain Router', actionId: 'explain_router', variant: 'secondary' },
    ],
    timestamp: '12:02 PM',
  },
];

export const EDITOR_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'ed-1',
    sender: 'user',
    text: 'Generate a modern dashboard card layout with a primary action button.',
    timestamp: '12:03 PM',
  },
  {
    id: 'ed-2',
    sender: 'assistant',
    senderName: 'Startend AI',
    text: "I've updated the split view. The Design Agent canvas now reflects the structural mockup, and the React Agent has generated the corresponding responsive code.",
    syncedBadge: true,
    timestamp: '12:04 PM',
  },
];
