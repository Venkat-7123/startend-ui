import { FileNode, WorkspaceItem, AgentProcess, ChatMessage } from '../types';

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
    colorType: 'purple',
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
import { Card, Button } from '@/components/ui';

export default function DashboardMockup() {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="p-4 grid grid-cols-3 gap-4">
      <div className="col-span-2 space-y-4">
        <Card className="h-24 flex items-center justify-center bg-[#1f1f21] border-[#3a494b]">
          {/* Image placeholder */}
          <div className="w-10 h-10 border border-[#3a494b] rounded flex items-center justify-center text-[#849495]">
            🖼️
          </div>
        </Card>
        <div className="h-4 w-3/4 bg-[#353437] rounded" />
      </div>
      <div className="col-span-1 space-y-2">
        <Button variant="primary" className="w-full bg-[#00f2ff] text-[#00363a] font-medium">
          Action
        </Button>
        <div className="h-8 bg-[#2a2a2c] rounded border border-[#3a494b]/60" />
        <div className="h-8 bg-[#2a2a2c] rounded border border-[#3a494b]/60" />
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

const App = () => {
  return (
    <div className="flex h-screen bg-background text-on-background">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 overflow-auto">
          {/* Main application content goes here */}
          <h1 className="text-headline-lg font-headline-lg mb-4">Welcome to Startend</h1>
          <p className="text-body-md">Start building your next masterpiece.</p>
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
    background-color: #131315;
    color: #e5e1e4;
    font-family: 'Inter', sans-serif;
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

export const INITIAL_AGENTS: AgentProcess[] = [
  {
    id: 'research-agent',
    name: 'Research Agent',
    icon: 'public',
    role: 'API and Specs Extraction',
    status: 'ACTIVE',
    statusColor: 'cyan',
    showCursor: true,
    logs: [
      {
        id: 'log-1',
        time: '12:04:01',
        tag: 'INIT',
        content: '[System] Commencing data acquisition for target architecture.',
      },
      {
        id: 'log-2',
        time: '12:04:05',
        tag: 'HTTP',
        content: '[GET] https://api.docs.example.com/v2/reference → 200 OK',
      },
      {
        id: 'log-3',
        time: '12:04:12',
        tag: 'PARSE',
        content: [
          'Extracted Key Endpoints:',
          '/auth/token - Rate limit: 100/min',
          '/data/stream - Requires WebSocket connection',
          '/models/v3 - Deprecation warning active',
        ],
        isBulletList: true,
      },
      {
        id: 'log-4',
        time: '12:04:22',
        tag: 'WARN',
        content: 'Endpoint /v2/legacy blocked by strict mode policy. Bypassing...',
        isWarning: true,
      },
      {
        id: 'log-5',
        time: '12:04:30',
        tag: 'PROC',
        content: 'Synthesizing requirements from collected documentation. Outputting to Plan queue...',
      },
    ],
  },
  {
    id: 'planning-agent',
    name: 'Planning Agent',
    icon: 'account_tree',
    role: 'Task Dependency Graph & Scheduling',
    status: 'SYNTHESIZING',
    statusColor: 'purple',
    showCursor: true,
    logs: [
      {
        id: 'plan-1',
        time: '12:04:30',
        tag: 'RECV',
        content: 'Received requirements payload from Research Agent.',
      },
      {
        id: 'plan-2',
        time: '12:04:31',
        tag: 'GRAPH',
        content: 'Constructing task dependency graph.',
      },
      {
        id: 'plan-3',
        time: '12:04:35',
        tag: 'NODE',
        content: 'Added Node [01]: Authenticate (Status: DONE)',
      },
      {
        id: 'plan-4',
        time: '12:04:36',
        tag: 'NODE',
        content: 'Added Node [02a]: Fetch User Data (Status: IN_PROG)',
      },
      {
        id: 'plan-5',
        time: '12:04:37',
        tag: 'NODE',
        content: 'Added Node [02b]: Init WebSocket (Status: WAIT)',
      },
      {
        id: 'plan-6',
        time: '12:05:01',
        tag: 'UPDATE',
        content: [
          'Context update applied via user instruction:',
          '> Rerouting to /models/v4',
          '> Injecting rate limit handling logic into Task 02a.',
        ],
      },
    ],
  },
  {
    id: 'ui-design-agent',
    name: 'UI Design Agent',
    icon: 'brush',
    role: 'Layout AST & Visual Token Generation',
    status: 'ACTIVE',
    statusColor: 'cyan',
    showCursor: true,
    logs: [
      {
        id: 'ui-1',
        time: '12:05:10',
        tag: 'INIT',
        content: 'Design Token Engine initialized with dark aesthetic palette.',
      },
      {
        id: 'ui-2',
        time: '12:05:14',
        tag: 'TOKENS',
        content: [
          'Calculated Active Color Variables:',
          '--color-primary: #00dbe7 (Electric Cyan)',
          '--color-surface: #131315 (Deep Pitch Neutral)',
          '--color-surface-card: #1f1f21 (Elevated Surface)',
          '--color-border: #3a494b (Hairline Cool Grey)',
          '--color-accent: #caa4ff (Soft Lilac)',
        ],
        isBulletList: true,
      },
      {
        id: 'ui-3',
        time: '12:05:22',
        tag: 'PROC',
        content: 'Generating responsive layout AST for DashboardMockup and Card primitives.',
      },
      {
        id: 'ui-4',
        time: '12:05:30',
        tag: 'SYNTH',
        content: [
          'Synthesized React Component Primitives:',
          '• Card: Rounded-lg, subtle border, shadow-md',
          '• Button: Variant primary with hover scale transition',
          '• DataGrid: Tabular layout with monospace numeral support',
        ],
      },
      {
        id: 'ui-5',
        time: '12:05:45',
        tag: 'SYNC',
        content: 'AST serialized to React JSX and synced to Live Editor buffer.',
      },
    ],
  },
  {
    id: 'react-agent',
    name: 'React Agent',
    icon: 'code_blocks',
    role: 'Component Synthesis & State Wiring',
    status: 'ACTIVE',
    statusColor: 'cyan',
    showCursor: true,
    logs: [
      {
        id: 'react-1',
        time: '12:05:46',
        tag: 'INIT',
        content: 'Vite HMR runtime connected on port 3000. Listening for AST tree changes.',
      },
      {
        id: 'react-2',
        time: '12:05:50',
        tag: 'PROC',
        content: 'Compiling src/components/DashboardMockup.tsx with TypeScript AST parser.',
      },
      {
        id: 'react-3',
        time: '12:05:58',
        tag: 'OK',
        content: 'Zero compilation errors detected. 0 warnings. Build artifact ready.',
      },
    ],
  },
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
